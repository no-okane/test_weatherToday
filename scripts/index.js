function updateWeather(randomWeather) {
    // 지역과 기온 업데이트
    document.querySelector(".weather .row1 h2").textContent = randomWeather.city;
    document.querySelector(".weather .row1 p").textContent = randomWeather.temp;

    // 날씨 설명 업데이트 (row3 span과 row2 span에 모두 적용)
    const weatherDescElement = document.querySelector(".weather .row3 span");
    weatherDescElement.textContent = randomWeather.desc;
    
    const row2DescElement = document.querySelector(".weather .row2 span");
    row2DescElement.textContent = randomWeather.desc;

    // 이미지 업데이트
    const weatherImage = document.querySelector(".weather .row2 img");
    if (randomWeather.desc === "맑음") {
        weatherImage.src = "./images/sun.png";
        weatherImage.alt = "맑음";
    } else if (randomWeather.desc === "흐림") {
        weatherImage.src = "./images/cloud.png";
        weatherImage.alt = "흐림";
    } else if (randomWeather.desc === "비") {
        weatherImage.src = "./images/rain.png";
        weatherImage.alt = "비";
    }
}

// 페이지 로드 시에도 랜덤 날씨 설정
document.addEventListener("DOMContentLoaded", function() {
    const randomWeather = weatherData[Math.floor(Math.random() * weatherData.length)];
    updateWeather(randomWeather);
});

// 새로고침 버튼 클릭 시에도 랜덤 날씨 업데이트
document.getElementById("reset").addEventListener("click", function() {
    const randomWeather = weatherData[Math.floor(Math.random() * weatherData.length)];
    updateWeather(randomWeather);
});