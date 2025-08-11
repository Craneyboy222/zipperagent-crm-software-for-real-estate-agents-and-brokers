/* JavaScript */
window.addEventListener('load', function() {
  console.log('Application Loaded');

  const showAlert = (message, type) => {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.appendChild(document.createTextNode(message));
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);

    setTimeout(() => alertDiv.remove(), 3000);
  };

  document.querySelector('button').addEventListener('click', function() {
    showAlert('Button Clicked!', 'success');
  });
});