import Allincom from "./Component/Allincom"


const App = () => {
  // const [studnet, setStudent] = useState("sam");
  // let Student11 = {
  //   name: "pritam",
  //   age: 23,
  //   Addres: "Noida sector-53",
  // }
  // let Student1 = {
  //   name: "ramlal",
  //   age: 3,
  //   Addres: "Noida sector-530",
  // }
  // let Student2 = {
  //   name: "raj",
  //   age: 2,
  //   Addres: "Noida sector-534",
  // }

  // let collegeName = ["NIT", "IIT", "LPU"]


  return (
    <div>
      {/* <Counter />
      <Toggle /> */}
      {/* <MultipleCondition name="pritamraj" age={25} email="rajpritamraj7261@gmail.com" /> */}
      {/* <College college={collegeName} /> */}
      {/* <Props Student={Student} />
      <Props Student={Student1} />
      <Props Student={Student2} /> */}

      {/* ============================================== */}
      {/* {studnet && <Student name={Student} />}
      <button onClick={() => setStudent("RAJU")}>Update the name</button> */}
      <Allincom />
    </div>
  )
}

export default App
