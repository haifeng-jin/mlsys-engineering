// Folds/expands chapter section lists in the sidebar TOC on hover: requires a
// 1s hover before expanding (cancelled if the pointer leaves early), and lets
// an in-progress expand finish before a 1s hold + collapse starts.
const OPEN_DELAY_MS = 1000;
const EXPAND_MS = 800;
const HOLD_MS = 1000;

document.querySelectorAll('#toc li.toc-chapter').forEach((li) => {
    let openedAt = null;
    let openTimer = null;
    let closeTimer = null;

    function open() {
        clearTimeout(closeTimer);
        closeTimer = null;
        if (openedAt !== null) {
            return;
        }
        clearTimeout(openTimer);
        openTimer = setTimeout(() => {
            openTimer = null;
            openedAt = performance.now();
            li.classList.add('toc-open');
        }, OPEN_DELAY_MS);
    }

    function close() {
        clearTimeout(openTimer);
        openTimer = null;
        if (openedAt === null) {
            return;
        }
        clearTimeout(closeTimer);
        const elapsed = performance.now() - openedAt;
        const remainingExpand = Math.max(0, EXPAND_MS - elapsed);
        closeTimer = setTimeout(() => {
            li.classList.remove('toc-open');
            openedAt = null;
            closeTimer = null;
        }, remainingExpand + HOLD_MS);
    }

    li.addEventListener('mouseenter', open);
    li.addEventListener('mouseleave', close);
});
