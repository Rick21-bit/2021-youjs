function renderVideos(list){
    let grid = document.getElementById("video-grid");
    grid.innerHTML = "";

    if(list.length === 0){
        grid.innerHTML = "<p>no videos found</p>";
        return;
    }

    for(let video of list){
        let card = document.createElement("div");
        card.className = "video-card";
        card.innerHTML = `
            <div class="thumb">
                <img src="${video.thumb}" alt="${video.title}">
            </div>
            <div class="info">
                <h3>${video.title}</h3>
                <p class="channel">${video.channel}</p>
                <p class="meta">${video.views} • ${video.time}</p>
            </div>
        `;
        card.addEventListener("click", function(){
            openPlayer(video.id);
        });
        grid.appendChild(card);
    }
}

function openPlayer(id){
    let overlay = document.getElementById("overlay");
    let player = document.getElementById("player");
    player.innerHTML = `<iframe width="900" height="506" src="https://www.youtube.com/embed/${id}" frameborder="0" allowfullscreen></iframe>`;
    overlay.classList.remove("hidden");
}

function closePlayer(){
    let overlay = document.getElementById("overlay");
    let player = document.getElementById("player");
    player.innerHTML = "";
    overlay.classList.add("hidden");
}

function searchVideos(query){
    let lower = query.toLowerCase();
    let filtered = VIDEOS.filter(function(video){
        return video.title.toLowerCase().indexOf(lower) !== -1 || video.channel.toLowerCase().indexOf(lower) !== -1;
    });
    renderVideos(filtered);
}

document.getElementById("search-btn").addEventListener("click", function(){
    searchVideos(document.getElementById("search").value);
});

document.getElementById("search").addEventListener("keyup", function(e){
    if(e.key === "Enter"){
        searchVideos(e.target.value);
    }
});

document.getElementById("close-btn").addEventListener("click", closePlayer);
document.getElementById("overlay").addEventListener("click", function(e){
    if(e.target.id === "overlay"){
        closePlayer();
    }
});

renderVideos(VIDEOS);
