import { useState } from "react";
import Cim from "../Cim";

const KeresNev = () => {
  const [beSzoveg, setBeSzoveg] = useState("");
  const [adatok, setAdatok] = useState([]);
  const [tolt, setTolt] = useState(false);
  const [hiba, setHiba] = useState(false);

  const keres = async () => {
    if (beSzoveg.trim() === "") {
      setAdatok({ error: "A mező nem lehet üres" });
      setHiba(true);
      return;
    }

   

    setHiba(false);
    setTolt(true);
    setAdatok([]);

    try {
      const bemenet = {
        szoveg: beSzoveg,
      };

      const response = await fetch(Cim.Cim + "/telefonKeresNev", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bemenet),
      });

      const data = await response.json();

      if (response.ok) {
        setAdatok(data);
        setHiba(false);
      } else {
        setAdatok(data);
        setHiba(true);
      }

      setTolt(false);
    } catch (error) {
      console.log(error);
      setHiba(true);
      setTolt(false);
    }
  };

  return (
    <div>
      <div className="cim">Keresés név szerint</div>

      <div className="keretKeres">
        <input
          type="text"
          placeholder='Adj meg egy szót...'
          style={{ width: "400px" }}
          onChange={(e) => setBeSzoveg(e.target.value)}
        />

        <br />

        <button className="btn btn-primary mb-3" onClick={keres}>
          Keresés
        </button>

        {tolt && (
          <div style={{ textAlign: "center" }}>
            Adatok betöltése folyamatban...
          </div>
        )}

        {hiba ? (
          <div className="text-danger">{adatok["error"]}</div>
        ) : (
          <ul>
            {adatok.map((elem, index) => (
              <li key={index}>
                <p><u>{elem.modell}</u> </p>
                <p>
                    <b>új ár:</b> 
                    {elem.uj_ar} Ft,
                    <b>használt ár:</b>
                 {elem.hasznalt_ar} Ft
                 </p>
                 <p>
                    <b>kijelző méret:</b> 
                    {elem.kijelzo_merete} ,
                    <b>tipus:</b>
                    {elem.okostelefon==1 ? "Okostelefon" : "Buta telefon"}
                    
                 </p>
               
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default KeresNev;