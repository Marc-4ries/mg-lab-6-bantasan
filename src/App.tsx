import { useState, useRef } from "react";
import type { FormEvent, ChangeEvent } from "react";
import Footer from "./Footer";

import"./App.css";

interface FeedbackData{
  studentName: string;
  studentID: string;
  bookTitle: string;
  author: string;
  reasonforrequest: string;
}

function App() {
  const[studentName, setStudentName] = useState<string>("");
  const[studentID, setStudentID] = useState<string>("");
  const[bookTitle, setBookTitle] = useState<string>("");
  const[author, setAuthor] = useState<string>("");
  const[reasonforrequest, setReasonforRequest] = useState<string>("");

  const [submittedData, setSubmittedData] = useState<FeedbackData|null>(null);

  const studentNameRef = useRef<HTMLInputElement>(null);
  const studentIDRef = useRef<HTMLInputElement>(null);
  const bookTitleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const reasonforrequestRef = useRef<HTMLTextAreaElement>(null);


  const handleControlledSubmit = (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data: FeedbackData = {
      studentName,
      studentID,
      bookTitle,
      author,
      reasonforrequest
    };
    
    setSubmittedData(data);

    setStudentName("");
    setStudentID("");
    setBookTitle("");
    setAuthor(""),
    setReasonforRequest("");
  };

  const handleUncontrolledSubmit = (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if(studentNameRef.current && studentIDRef.current && bookTitleRef.current && authorRef.current && reasonforrequestRef.current){

      const data: FeedbackData = {
        studentName: studentNameRef.current.value,
        studentID: studentIDRef.current.value,
        bookTitle: bookTitleRef.current.value,
        author: authorRef.current.value,
        reasonforrequest: reasonforrequestRef.current.value
      };

      console.log("Uncontrolled Form Data:", data);

      alert("Check the console for submitted data.");
    }
  };

  return(

    <><div className="min1">
      <h1>Book Request Form</h1>
      {/* Controlled Form */}

      <h2>Book Request on Controlled Form</h2>
      <br />

      <form onSubmit={handleControlledSubmit}>

        <div>
          <label>Student Name:</label><br />

          <input
            type="text"
            value={studentName}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setStudentName(e.target.value)} />
        </div>
        <br />
        <div>
          <label>Student ID:</label><br />

          <input
            type="text"
            value={studentID}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setStudentID(e.target.value)} />
        </div>
        <br />
        <div>
          <label>Book Title:</label><br />

          <input
            type="text"
            value={bookTitle}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setBookTitle(e.target.value)} />
        </div>
        <br />
        <div>
          <label>Author:</label><br />

          <input
            type="text"
            value={author}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)} />
        </div>
        <br />
        <div>
          <label>Reason for Request:</label><br />

          <textarea
            value={reasonforrequest}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setReasonforRequest(e.target.value)} />
        </div>
        <br />

        <button type="submit">Submit Request on Controlled Form</button>
      </form>

      {/* Display Controlled Data */}
      {submittedData && (

        <div className="cont2">
          <h3>Submitted Feedback</h3>
          <p><strong>Student Name:</strong>{submittedData.studentName}</p>
          <p><strong>Student ID:</strong>{submittedData.studentID}</p>
          <p><strong>Book Title:</strong>{submittedData.bookTitle}</p>
          <p><strong>Author:</strong>{submittedData.author}</p>
          <p><strong>Reason for Request:</strong>{submittedData.reasonforrequest}</p>
        </div>
      )}

      <hr className="cont3" />
      <br />
      {/* Uncontrolled Form */}
      <h2>Book Request on Uncontrolled Form</h2>
      <br />
      <form onSubmit={handleUncontrolledSubmit}>
        <div>
          <label>Student Name:</label><br />
          <input type="text" ref={studentNameRef} />
        </div>
        <br />
        <div>
          <label>Student ID:</label><br />
          <input type="text" ref={studentIDRef} />
        </div>
        <br />
        <div>
          <label>Book Title:</label><br />
          <input type="text" ref={bookTitleRef} />
          <br />
        </div>
        <div>
          <br />
          <label>Author:</label><br />
          <input type="text" ref={authorRef} />
          <br />
        </div>
        <div>
          <br />
          <label>Reason for Request:</label><br />
          <textarea ref={reasonforrequestRef} />
          <br />
        </div>
        <br />
        <button type="submit">
          Submit Request on Uncontrolled Form
        </button>
      </form>
        <br />
        <br />
    </div>
    <></>
    <footer className='footer'>
        <Footer />
      </footer>
      </>

);
}
export default App;