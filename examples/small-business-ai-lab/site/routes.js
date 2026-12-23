// Keep previously shared workshop bookmarks working after the library move.
function openWorkshopBookmark(){
  if(/^#(story|orders|oven|offer|workshops?|tools|guides|guide-[1-8]|cases|shift|learn|moreLessons|about|basics|practice|lessons)$/.test(location.hash)){
    location.replace('library.html'+location.hash);
  }
}
openWorkshopBookmark();
window.addEventListener('hashchange',openWorkshopBookmark);
