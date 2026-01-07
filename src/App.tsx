import { useState } from 'react'
import './App.css'
import { FaWind } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { FaSearchLocation } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import axios from 'axios';
import { TbTemperatureCelsius } from "react-icons/tb";
import clear from "./img/clear.png";
import cloud from "./img/cloud.png";
import mist from "./img/mist.png";
import rain from "./img/rain.png";
import snow from "./img/snow.png";
import error from "./img/404.png";

function App() {
  const [image, setImage] = useState<string>("");
  const [description, setDescription] = useState();
  const [wind, setWind] = useState();
  const [humidity, setHumidity] = useState();
  const [temp, setTemp] = useState();
  const [city, setCity] = useState("");
  const [showDetails, setShowDetails] = useState(false);

  const APIKey = import.meta.env.VITE_API_KEY;

  const getData = async () => {
    try {
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}&lang=tr`);


      setTemp(response.data.main.temp);
      setWind(response.data.wind.speed);
      setHumidity(response.data.main.humidity);
      setDescription(response.data.weather[0].description);

      switch (response.data.weather[0].main) {
        case 'Clear':
          setImage(clear);
          break;
        case 'Clouds':
          setImage(cloud);
          break;
        case 'Rain':
          setImage(rain);
          break;
        case 'Snow':
          setImage(snow);
          break;
        case 'Haze':
          setImage(mist);
          break;

        default:
          setImage(clear);
      }
      setShowDetails(true);
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <div>
      <div className="container">
        <div className="search-box">
          <FaLocationDot size={25} />
          <input type="text" placeholder='Search Location' onChange={(e) => setCity(e.target.value)} onKeyDown={(e) => e.key === "Enter" && getData()} />
          <button onClick={getData}> <FaSearchLocation size={25} /> </button>
        </div>
        <div className={`weather-details ${showDetails ? "show" : ""}`}>
          <div className='main-details'>
            <img src={image} />
            <p className='temparature'> {temp} <TbTemperatureCelsius size={40} /> </p>
            <p className='description'> {description} </p>
          </div>
          <div className='other-details'>
            <div>
              <WiHumidity size={40} />
              <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                <p style={{ fontSize: "20px" }}>Nem: </p>
                <p className='humidity'>{humidity}%</p>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <FaWind size={25} />
              <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                <p>Rüzgar: </p>
                <p className='wind'>{wind} </p>
                <p>km/h</p>
              </div>
            </div>
          </div>
        </div>
        <div className="error">

        </div>
      </div>
    </div>
  )
}

export default App
