import MedicalReportForm from "./MedicalReportForm";
import "./App.css";
import testImage from "./download.jpg/";




function App() {
  return (
    <div className="report">
      <img className="img"  src={testImage} alt="download" />
      <MedicalReportForm  className="medical-report"/>
    </div>
  );
}

export default App;
