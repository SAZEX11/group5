const iframes = document.querySelectorAll("iframe");

iframes.forEach((iframe) => {

iframe.addEventListener("mouseenter", () => {

  // Stop all other videos
  iframes.forEach((item) => {

    if(item !== iframe){

      let src = item.src;
      item.src = src;

    }

  });

});

});