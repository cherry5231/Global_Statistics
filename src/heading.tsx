let titlename : string =  "Global Statistics"
function heading() {
  return <h1>{titlename} </h1>;

}


export default heading;

export function Para1() {
  return (
    <div>
      <p>Let's review the global statistics of the world and present world condition.</p>

      <p>Below are 8 components:</p>

      <ol>
        <li>Hunger</li>
        <li>Poverty</li>
        <li>Economy</li>
        <li>Population</li>
        <li>Freedom</li>
        <li>Tourism</li>
        <li>Pollution</li>
        <li>Employment and Business Rate</li>
      </ol>
    </div>
  );
}
export function Regions() {
  return (
    <div>
      <p> The major regions that are classified in these statistics are : </p>
      <ol>

      <li>Sub-Saharan Africa</li>
      <li>Oceania (excluding Australia & New Zealand)	</li>
      <li> Australia & New Zealand</li>
      <li> Western Asia & Northern Africa	</li>
      <li> Central & Southern Asia	</li>
      <li> Latin America & Caribbean	</li>
      <li> Asia </li>
      <li>Africa </li>
      <li>World </li>

      </ol>
    </div>
  )

}
export function piechart1(){
  return(
    <div className="piechart1">
      {/* Pie chart content */}
      </div>
  )
}