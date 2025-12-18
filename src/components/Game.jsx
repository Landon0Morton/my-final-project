import { faFloppyDisk } from '@fortawesome/free-regular-svg-icons';
import { faMagicWandSparkles } from '@fortawesome/free-solid-svg-icons/faMagicWandSparkles';
import { faWarning } from '@fortawesome/free-solid-svg-icons/faWarning';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import React, {useState, useEffect} from 'react'

function Game(props) {
  const [editMode, setEditMode] = useState(false);
  const [gameName, setGameName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [rating, setRating] = useState('');
  const [releaseYear, setReleaseYear] = useState('');

  useEffect(() => {
    setGameName(props.game.gameName);
    setCompanyName(props.game.companyName);
    setRating(props.game.rating);
    setReleaseYear(props.game.releaseYear);
  }, []);

  const saveGame = () => {
    setEditMode(false);
    const updatedGame = {gameName:gameName, companyName:companyName, rating:rating, releaseYear:parseInt(releaseYear), id:props.game.id, image:props.game.image}
    props.updateGame(updatedGame);
  }
  return (
    <div>
      <div className='card'>
            <img src= {props.game.image} alt='missing image' className="card-image-top mx-auto"/>
            {!editMode &&
            <ul className='list-group list-group-flush'>
              <li className='list-group-item'>{props.game.gameName}</li>
              <li className='list-group-item'>{props.game.companyName}</li>
              <li className='list-group-item'>{props.game.rating}</li>
              <li className='list-group-item'>{props.game.releaseYear}</li>
              <button type='button' className='btn btn-danger btn-md' onClick={() => props.removeGame(props.game)}>Delete Game<FontAwesomeIcon icon={faWarning} /></button>
              <button type='button' className='btn btn-warning' onClick={() => setEditMode(true)}>Edit Game<FontAwesomeIcon icon={faMagicWandSparkles} /></button>
            </ul>
            }
            {editMode && <ul className='list-group list-group-flush'>
              <li className='list-group-item text-center'><input type='text' className='form-control' value={gameName} onChange={(e) => setGameName(e.currentTarget.value)}/></li>
              <li className='list-group-item text-center'><input type='text' className='form-control' value={companyName} onChange={(e) => setCompanyName(e.currentTarget.value)}/></li>
              <li className='list-group-item text-center'><input type='text' className='form-control' value={rating} onChange={(e) => setRating(e.currentTarget.value)}/></li>
              <li className='list-group-item text-center'><input type='text' className='form-control' value={releaseYear} onChange={(e) => setReleaseYear(parseInt(e.currentTarget.value))} /></li>
              <li className='list-group-item text-center'><button type='button' className='btn btn-secondary' onClick={saveGame}>Save<FontAwesomeIcon icon={faFloppyDisk}/></button></li>
              </ul>}
          </div>
    </div>
  )
}
export default Game