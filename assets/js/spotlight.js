/* Project spotlight — click-to-play video facade.
 *
 * The spotlight shows a local poster image instead of a YouTube <iframe>, so
 * the page makes no request to Google and sets no third-party cookie until the
 * visitor actually presses play. On the first click the poster button is
 * swapped for the real player, already autoplaying.
 *
 * Markup contract (see the spotlight block in index/nature/space.html):
 *
 *   <div>                                   <- the stage; keeps the layout box
 *     <button class="yt-facade"
 *             data-yt="<11-char video id>"
 *             data-yt-title="<iframe title>">
 *       ...poster image, gradient, play badge...
 *     </button>
 *   </div>
 *
 * The replacement iframe copies the button's own box (full width, 16:9), so the
 * stage needs no sizing of its own and nothing shifts when the swap happens.
 *
 * Shared by all three CV designs; hover and focus states live in each design's
 * stylesheet under `.yt-facade`.
 */
(() => {
  'use strict';

  const ID = /^[\w-]{11}$/;

  const play = (btn) => {
    const id = btn.getAttribute('data-yt');
    if (!ID.test(id || '')) return;

    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id +
      '?autoplay=1&rel=0&modestbranding=1';
    frame.title = btn.getAttribute('data-yt-title') || 'Project video';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; ' +
      'gyroscope; picture-in-picture; web-share; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.setAttribute(
      'style',
      'display:block;width:100%;aspect-ratio:16/9;border:0;background:#000;'
    );

    const stage = btn.parentNode;
    if (!stage) return;
    stage.replaceChild(frame, btn);
    frame.focus();
  };

  document.addEventListener('click', (e) => {
    const el = e.target;
    const btn = el && el.closest ? el.closest('.yt-facade[data-yt]') : null;
    if (!btn) return;
    e.preventDefault();
    play(btn);
  });
})();
