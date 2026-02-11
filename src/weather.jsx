import { useState, useEffect } from "react";
import "./weather.css";

function Weather() {
  // 天気データを保存するステート
  const [weatherData, setWeatherData] = useState(null);
  const [areaName, setAreaName] = useState(''); 

  // 読み込み中かどうかを管理するステート
  const [loading, setLoading] = useState(true);
  // エラー情報を保存するステート
  const [error, setError] = useState(null);

  // 画面が最初に表示されたタイミングで1回だけ実行される
  useEffect(() => {
    fetch("https://www.jma.go.jp/bosai/forecast/data/forecast/016000.json")
      .then((response) => {
        // 通信に失敗したらエラーを発生させる
        if (!response.ok) throw new Error("通信エラー");
        // JSON形式に変換
        return response.json();
      })
      .then((data) => {
        // 取得したデータの中から今日の天気部分を取り出す
      const timeSeriesData = data[0].timeSeries[0];
        const times = timeSeriesData.timeDefines; 
        const weatherInfo = timeSeriesData.areas[0].weathers; 
          setAreaName(timeSeriesData.areas[0].area.name); 
        const combinedData = times.map((time, index) => ({
          time: new Date(time).toLocaleDateString("ja-JP", {
            month: "long",
            day: "numeric",
            weekday: "short",
          }),
          weather: weatherInfo[index],
        }));
        // ステートに保存して画面に反映させる
        setWeatherData(combinedData);
      })
      .catch((error) => {
        // エラーが起きた場合はエラーステートに保存
        setError(error);
      })
      .finally(() => {
        // 成功・失敗に関係なく、読み込み中を終了する
        setLoading(false);
      });
  }, []);

  return (
    <div className="weather-container">
      <div className="weather-card">
        <h1 className="weather-card-title">天気予報</h1>
        <p className="weather-card-description">知っときましょう！</p>
      </div>

      {/* 読み込み中のときだけ表示 */}
      {loading && <p className="loading">読み込み中...</p>}

      {/* エラーがあれば表示 */}
      {error && <p className="error">エラーが発生しました: {error.message}</p>}

      {/* 天気データが取得できたら表示 */}
      {weatherData && (
        <div className="weather-info">
          <h2>{areaName}の天気予報</h2>
          {/* 配列になっている天気情報を文字列として整形 */}
          <div className="weather-details">
            {weatherData.map((item, index) => (
              <div key={index} className="weather-item">
                <span className="time">{item.time}</span>
                <span className="weather">{item.weather}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
