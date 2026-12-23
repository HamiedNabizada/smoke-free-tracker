// "Back" link on the static pages. Own file, because the CSP blocks inline scripts.
const backLink = document.getElementById('backLink');

if (backLink && document.referrer && new URL(document.referrer).origin === window.location.origin) {
    backLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.history.back();
    });
}
