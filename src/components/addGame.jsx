import React, {useState} from 'react'
import {nanoid} from 'nanoid'
import './addGame.css'

function AddGame(props) {
  //id, firstName, lastName, email, photo
  const [gameName, setGameName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [rating, setRating] = useState('');
  const [selectedFile, setSelectedFile] = useState('');
  const [releaseYear, setReleaseYear] = useState();

  const doWork = () => {
    const newGame = {"id":nanoid(), "gameName":gameName, "companyName":companyName, "rating":rating, "image":URL.createObjectURL(selectedFile), "releaseYear":parseInt(releaseYear)}
    props.addGame(newGame)
  }

  const imageUpdate = (e) => {
    setSelectedFile(e.target.files[0])
  }
  return (
    <div className='row mt-5' id='addGame'>
      <h3>Add Game</h3>
      <div className='col-md-2'>
        <label htmlFor='txtGameName' className='form-Label'>Game Name:</label>
        <input type='text' id='txtGameName' placeholder='Game Name' className='form-control' onChange={(e) => setGameName(e.currentTarget.value)} value={gameName} />
      </div>
      <div className='col-md-2'>
        <label htmlFor='txtCompanyName' className='form-Label'>Company Name:</label>
        <input type='text' id='txtCompanyName' placeholder='Company Name' className='form-control' onChange={(e) => setCompanyName(e.currentTarget.value)} value={companyName} />
      </div>
      <div className='col-md-2'>
        <label htmlFor='txtRating' className='form-Label'>Rating:</label>
        <input type='text' id='txtRating' placeholder='Rating' className='form-control' onChange={(e) => setRating(e.currentTarget.value)} value={rating} />
      </div>
      <div className='col-md-2'>
        <label htmlFor='fileUpload' className='form-Label'>Game Image</label>
        <input type='file' name='file' id='fileUpload' onChange={imageUpdate}/>
      </div>
      <div className='col-md-2'>
        <label htmlFor='txtReleaseYear' className='form-Label'>Release Year:</label>
        <input type='text' id='txtReleaseYear' placeholder='Release Year' className='form-control' onChange={(e) => setReleaseYear(e.currentTarget.value)} value={releaseYear} />
      </div>
      <div className='col-md-2'>
        <button type='button' id='btnAdd' className='btn btn-primary btn-lg' onClick={doWork}>Add Game</button>
      </div>

    </div>
  )
}

export default AddGame
