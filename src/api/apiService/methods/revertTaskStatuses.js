const revertTaskStatuses = (status) => {
  switch (status) {
    case 0:
      return 'idea';
    case 1:
      return 'incomplete';
    case 2:
      return 'complete';
    case 3:
      return 'not_relevant';
    default:
      return 'all';
  }
};

export default revertTaskStatuses;
