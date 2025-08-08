export function confirmSatisfaction(){

    const divImgStatis = document.createElement("div");
    const imgSatisfaction = document.createElement("img");

    document.body.appendChild(divImgStatis);
    
    if (confirm("Etes vous de bonne humeur ?") == true){
        imgSatisfaction.src = "https://wallpapers-clan.com/wp-content/uploads/2022/07/kuromi-pfp-29.jpg";
        divImgStatis.appendChild(imgSatisfaction);

    } else {
        imgSatisfaction.src = "https://cdn.pfps.gg/pfps/8453-kuromi-10.png";
        divImgStatis.appendChild(imgSatisfaction);
    }

}