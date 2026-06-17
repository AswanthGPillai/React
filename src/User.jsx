import React, { useState } from 'react'
import './User.css'

const User = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [contact, setContact] = useState('')
    const [password, setPassword] = useState('')
    const [district, setDistrict] = useState('')
    const [data, setData] = useState({
        name: '',
        email: '',
        contact: '',
        password: '',
        district: '',
    })

    const handleSubmit = () => {
        setData({
            name: name,
            email: email,
            contact: contact,
            password: password,
            district: district
        })

       
    }

     const clearForm = () => {
            setData({
                name: "",
                email: "",
                contact: "",
                password: "",
                district: ""
            })
        }


    return (
        <div className='body'>
            <div className='container'>
                <div className='row'>
                    <div className='col'>Name</div>
                    <div className='col'><input type="text" name="" id="" onChange={(e) => setName(e.target.value)} /></div>
                </div>
                <div className='row'>
                    <div className='col'>Email</div>
                    <div className='col'><input type="email" name="" id="" onChange={(e) => setEmail(e.target.value)} /></div>
                </div>
                <div className='row'>
                    <div className='col'>Contact</div>
                    <div className='col'><input type="text" name="" id="" onChange={(e) => setContact(e.target.value)} /></div>
                </div>
                <div className='row'>
                    <div className='col'>New</div>
                    <div className='col'><input type="text" name="" id=""  /></div>
                </div>
                <div className='row'>
                    <div className='col'>Password</div>
                    <div className='col'><input type="text" name="" id="" onChange={(e) => setPassword(e.target.value)} /></div>
                </div>
                <div className='row'>
                    <div className='col'>District</div>
                    <div className='col'><select name="" id="" onChange={(e) => setDistrict(e.target.value)}>
                        <option value="">Select District</option>
                        <option value="Ernakulam">Ernakulam</option>
                        <option value="Kollam">Kollam</option>
                    </select></div>
                </div>
                <div className='btnrow'>
                    <button type="submit" onClick={handleSubmit}>SUBMIT</button>
                    <button type="reset" onClick={clearForm}>CLEAR</button>
                </div>
            </div>

            <div className='container'>
                <div className='row'>
                    <div className='col'>Name</div>
                    <div className='col'>{data.name}</div>
                </div>
                <div className='row'>
                    <div className='col'>Email</div>
                    <div className='col'>{data.email}</div>
                </div>
                <div className='row'>
                    <div className='col'>Contact</div>
                    <div className='col'>{data.contact}</div>
                </div>
                <div className='row'>
                    <div className='col'>Password</div>
                    <div className='col'>{data.password}</div>
                </div>
                <div className='row'>
                    <div className='col'>District</div>
                    <div className='col'>{data.district}</div>
                </div>
            </div>
        </div>
    )
}

export default User