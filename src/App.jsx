import './App.css';
import img from './assets/phtoto.png';
function App() {
  return (
    <>
      <h1>Internship Registration Form</h1>
    <div className='container'>
      <form method="get" name="f">
        <fieldset>
          <legend> Username: </legend>
          <label htmlFor="user"></label>
          <input type="text" name="user" required />
        </fieldset>
        <fieldset>
          <legend> Password: </legend>
          <label htmlFor="pass"></label>
          <input type="password" name="pass" required />
        </fieldset>
        <fieldset>
          <legend> Email: </legend>
          <label htmlFor="mail"></label>
          <input type="email" name="mail" />
        </fieldset>
        <fieldset>
          <legend> Resume: </legend>
          <label htmlFor="res"></label>
          <input type="file" name="res" />
        </fieldset>
        <fieldset>
          <legend> Phone: </legend>
          <label htmlFor="phone"></label>
          <input type="tel" name="phone" />
        </fieldset>
        <fieldset>
          <legend> Gender: </legend>
          <label htmlFor="gen"></label>
          <input type="radio" name="gen" value="male" />
          Male
          <input type="radio" name="gen" value="female" />
          Female
          <input type="radio" name="gen" value="others" />
          Others
        </fieldset>
        <fieldset>
          <legend> DateOfBirth: </legend>
          <label htmlFor="dob"></label>
          <input type="date" name="dob" />
        </fieldset>
        <fieldset>
          <legend> How do you know: </legend>
          <select name="opt">
            <option value="select" selected>
              select
            </option>
            <option value="Linkedin">Linkedin</option>
            <option value="Company careers">Company careers</option>
            <option value="Referral">Referral</option>
            <option value="others">others</option>
          </select>
        </fieldset>
        <input type="checkbox" checked />
        Obeying for all Terms & Conditions of the company on my own believe
        <br />
        <div className="last">
        <input type="submit" />
        <input type="reset" />
        </div>
      </form>
      <img src={img}/>
      </div>
    </>
  );
}

export default App;
