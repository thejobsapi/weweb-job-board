import { test } from 'node:test';
import assert from 'node:assert/strict';
import { boardId, mountBoard } from '../src/board.mjs';

const id = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
const url = 'https://thejobsapi.com/integrations/widget/results/' + id;

test('only public board links select live jobs', () => {
  assert.equal(boardId('live', ' ' + url + ' '), id);
  assert.equal(boardId('live', 'https://thejobsapi.com/api/job-boards/' + id), id);
  assert.equal(boardId('sample', url), 'demo');
  assert.equal(boardId(undefined), 'demo');
  for (const value of [null, 1, {}, '', 'demo', url + '?key=x', url + '/more', url.replace('.com', '.com.example.org')]) {
    assert.equal(boardId('live', value), null);
  }
  assert.equal(boardId('other', url), null);
});

test('invalid live configuration never requests sample jobs', () => {
  let message;
  mountBoard(null, null, 'board', error => { message = error; });
  assert.match(message, /public board URL/);
});

test('each instance dispatches disposal only to its own widget', () => {
  const nodes = [];
  const parent = {
    ownerDocument: {
      defaultView: { Event },
      createElement: tag => tag === 'script' ? Object.assign(new EventTarget(), {dataset:{}}) :
        { append(script) { this.script = script; }, remove() { this.removed = true; } },
    },
    append(node) { nodes.push(node); },
  };
  const stop = mountBoard(parent, id, 'latest-jobs', assert.fail);
  mountBoard(parent, 'demo', 'unrecognized', assert.fail);
  const script = nodes[0].script;
  assert.equal(script.src, 'https://thejobsapi.com/widget.js');
  assert.deepEqual(script.dataset, { board: id, layout: 'latest-jobs' });
  assert.deepEqual(nodes[1].script.dataset, { board: 'demo' });
  let disposed = false;
  script.addEventListener('dispose', () => { disposed = true; });
  stop();
  assert.ok(disposed && nodes[0].removed && !nodes[1].removed);
});
