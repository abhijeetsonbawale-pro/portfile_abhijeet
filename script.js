
// Print the resume or save it as a PDF

function printResume() {
    window.print();
}

// Display the profile photo if it is available

document.querySelectorAll(".photo img").forEach(function (image) {

    const placeholder = image.previousElementSibling;

    function showPhoto() {
        image.hidden = false;
        placeholder.hidden = true;
    }

    function showPlaceholder() {
        image.hidden = true;
        placeholder.hidden = false;
    }

    image.addEventListener("load", showPhoto);
    image.addEventListener("error", showPlaceholder);

    if (image.complete) {

        if (image.naturalWidth > 0) {
            showPhoto();
        } else {
            showPlaceholder();
        }
    }

});
// Theme preference shared across pages.
const themeButton = document.querySelector('.theme-toggle');
try { document.documentElement.classList.toggle('dark', localStorage.getItem('portfolio-theme') === 'dark'); } catch(e) {}
if (themeButton) themeButton.addEventListener('click', () => { const dark = document.documentElement.classList.toggle('dark'); themeButton.setAttribute('aria-pressed', String(dark)); try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch(e) {} });

// Toggle navigation on every page.
const menuButton = document.querySelector('.menu-toggle');
const siteMenu = document.getElementById('site-menu');
if (menuButton && siteMenu) {
  function setMenu(open) {
    siteMenu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }
  menuButton.addEventListener('click', () => setMenu(siteMenu.hidden));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && !siteMenu.hidden) { setMenu(false); menuButton.focus(); } });
  siteMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
}
