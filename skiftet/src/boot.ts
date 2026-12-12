if (new URLSearchParams(location.search).has('coast')) {
  void import('./coast/app');
} else {
  document.getElementById('coastLaunch')!.onclick = () => {
    location.search = '?coast=1';
  };
  void import('./main');
}
