import { useState, useContext } from 'react';
import { Link } from "react-router-dom";
import Counter from './counter';
import { dataContext } from './home';
function Login() {
    const [pwd1, setPwd1] = useState('');
    const [pwd2, setPwd2] = useState('');
    const [same, setSame] = useState(false);
const data = useContext(dataContext);
    function handlePwd1Change(event) {
        setPwd1(event.target.value);
        console.log('Password 1:', event.target.value);
    }

    function handlePwd2Change(event) {
        setPwd2(event.target.value);
        if (pwd1 !== event.target.value) {
            setSame(false);
            console.log('Passwords do not match!');
        } else {
            setSame(true);
            console.log('Passwords match!');
        }
    }

    function handlePasswordcheck(event) {

        console.log('checkbox clicked', event.target.checked);
    }

   
    return (
        <>
       <h2>{data}</h2>
       <Counter/>
        <Link to="/">Home</Link>
            <form className="my-5" style={{ width: '400px', margin: '0 auto', marginTop: '100px' }}>
                <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input type="email" className="form-control" />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input value={pwd1} onChange={handlePwd1Change} type="password" className="form-control" />
                </div>
                <div className="mb-3">
                    <label className="form-label">Confirm Password</label>
                    <input value={pwd2} onChange={handlePwd2Change} type="password" className="form-control" />
                </div>
                <div className="mb-3 form-check">
                    <input onChange={handlePasswordcheck} type="checkbox" className="form-check-input" />
                    <label className="form-check-label" > I Agree</label>
                </div>
                {same && <p>Passwords match!</p>}
                {!same && <p>Passwords do not match!</p>}
                <button type="submit" className="btn btn-primary">Create account</button>
            </form>
        </>
    )

}
export default Login;