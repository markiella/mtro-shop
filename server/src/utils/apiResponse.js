function success(data, message = 'OK') {
  return { success: true, message, data };
}

function failure(message = 'Error', data) {
  return { success: false, message, data };
}

module.exports = {
  success,
  failure,
};
