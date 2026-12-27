export function PriceTable() {
  return (
    <div className="table-scroll">
      <table className="price-table">
        <caption className="note" style={{ captionSide: "bottom", textAlign: "left", padding: "10px 2px" }}>
          Aptuvenas tirgus cenas bez PVN, 2026. gads.
        </caption>
        <thead>
          <tr>
            <th>Darbs</th>
            <th>Cena</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Pilna bruģēšana ar materiāliem un pamata sagatavošanu</td>
            <td>55–85 €/m²</td>
          </tr>
          <tr>
            <td>Tikai bruģa ieklāšanas darbs bez materiāliem</td>
            <td>20–35 €/m²</td>
          </tr>
          <tr>
            <td>Ceļa / ietves apmales ar materiāliem un betonēšanu</td>
            <td>14–24 €/m</td>
          </tr>
          <tr>
            <td>Klinkera / dekoratīvais bruģis</td>
            <td>+15–25 €/m²</td>
          </tr>
          <tr>
            <td>Granīta bruģis</td>
            <td>+35–55 €/m²</td>
          </tr>
          <tr>
            <td>Eko režģis</td>
            <td>Bāze +5 €/m²</td>
          </tr>
          <tr>
            <td>Vecā seguma demontāža un izvešana</td>
            <td>+10–18 €/m²</td>
          </tr>
          <tr>
            <td>Lietus ūdens notekas / trapu izbūve</td>
            <td>+350–900 €</td>
          </tr>
          <tr>
            <td>Ģeotekstils un papildu smilts sarežģītā gruntī</td>
            <td>+6–12 €/m²</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
