export default {
  editor: { label: { en: 'The Jobs API' } },
  properties: {
    source: {
      label: { en: 'Jobs' }, type: 'TextSelect', section: 'settings', defaultValue: 'sample',
      options: { options: [
        { value: 'sample', label: 'Free US sample' },
        { value: 'live', label: 'Saved job board' },
      ] },
    },
    boardUrl: {
      label: { en: 'Public board URL' }, type: 'Text', section: 'settings', defaultValue: '',
      hidden: content => content?.source !== 'live',
      bindable: true,
    },
    layout: {
      label: { en: 'Display' }, type: 'TextSelect', section: 'settings', defaultValue: 'board',
      options: { options: [
        { value: 'board', label: 'Full job board' },
        { value: 'job-search-bar', label: 'Search bar' },
        { value: 'latest-jobs', label: 'Five latest jobs' },
        { value: 'job-carousel', label: 'Job carousel' },
      ] },
    },
  },
};
