

const College = ({ college }) => {


  return (
    <div>
      <h1>{college}</h1>
      {/* Also we can use by indexing number we can print... */}
      <h1>{college[0]}</h1>
    </div>
  )
}
export default College;