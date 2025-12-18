import { useState, useEffect } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {nanoid} from 'nanoid';
import AddGame from './components/addGame';
import Game from './components/Game';
import _ from 'lodash';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faSearch} from '@fortawesome/free-solid-svg-icons';

function App() {
 
  const [allGames, setAllGames] = useState([]);

  const [searchResults, setSearchResults] = useState([]);

  const [keywords, setKeywords] = useState('');

  const [releaseYear, setReleaseYear] = useState('');

  useEffect(() => {
    if(localStorage){
      const gamesLocalStorage = JSON.parse(localStorage.getItem('games'));

      if(gamesLocalStorage){
        saveGames(gamesLocalStorage);
      }else{
        saveGames(games);
      }
    }
  }, []);

  const addGame = (newGame) => {
    const updatedGames =[...allGames, newGame];
    saveGames(updatedGames);
  }

  const saveGames = (games) => {
    setAllGames(games);
    setSearchResults(games);
    if(localStorage){
      localStorage.setItem('games', JSON.stringify(games));
      console.log("saved to local storage");
    }
  }

  const removeGame = (gameToDelete) => {
    const updatedGameArray = allGames.filter(game => game.id !== gameToDelete.id);
    saveGames(updatedGameArray);
  }

  const updateGame = (updatedGame) => {
    //console.table(updatedGame);
    const updatedGameArray = allGames.map(game => game.id === updatedGame.id ? {...game, ...updatedGame} : game);
    saveGames(updatedGameArray)
  }

  const searchGames = () => {
    let keywordsArray = [];
  
    if(keywords){
      keywordsArray = keywords.toLowerCase().split(' ')
    }

    if(releaseYear){
      keywordsArray.push(releaseYear.toString())
    }

    if(keywordsArray.length) {
      const searchResults = allGames.filter(game => {
        for(const word of keywordsArray){
          if(game.gameName.toLowerCase().includes(word) || game.companyName.toLowerCase().includes(word) || game.releaseYear === parseInt(word)){
            return true;
          }
        }
        return false;
      });
      setSearchResults(searchResults);
    } else{
      setSearchResults(allGames);
    }
  }


  const games =[{
  id: nanoid(),
  gameName: "Elden Ring",
  companyName: "FromSoft",
  rating: "10/10",
  image: "images/EldenRing.jpg",
  releaseYear: 2022

}, {
  id: nanoid(),
  gameName: "7 Days To Die",
  companyName: "The Fun Pimps",
  rating: "8/10",
  image: "images/7Days.jpg",
  releaseYear: 20

  }, {
  id: nanoid(),
  gameName: "Terraria",
  companyName: "ReLogic 505",
  rating: "9/10",
  image: "images/Terraria.jpg",
  releaseYear: 2022

}, {
  id: nanoid(),
  gameName: "Risk Of Rain 2",
  companyName: "GearBox Studios",
  rating: "10/10",
  image: "images/ROR2.jpg",
  releaseYear: 2022

}, {
  id: nanoid(),
  gameName: "The King is Watching",
  companyName: "HypnoHead Studio",
  rating: "10/10",
  image: "images/KingWatch.jpg",
  releaseYear: 2022
}]

  return (
    <div className='container'>
      <div className='row' id='allGames'>
        <h3>Current Games</h3>
        {searchResults && searchResults.map((game) => 
        (
<div className='col-lg-2' key={game.id}>
          <Game game={game} removeGame={removeGame} updateGame={updateGame}/>
        </div>)
      )}
        
    </div>
      {/*!allStudents && <button type='button' className='btn btn-lg btn-success' onClick={() => saveStudents(students)}>Save Students</button>*/}
    <AddGame addGame={addGame} />
      <div className='row mt-4' id='searchGames'>
      <h3>Search Games</h3>
      <div className='col--md-4'>
        <label htmlFor='txtKeywords'>Search by Game Name or Company Name</label>
        <input type='text' className='form-control' placeholder='Enter Game or Company Name' onChange={(e) => setKeywords(e.currentTarget.value)} value={keywords} />
      </div>
      <div className='col--md-4'>
        <select value={releaseYear} onChange={ (e) => setReleaseYear(e.currentTarget.value)} className='form-select'>
          <option value=''>Select Year</option>
          {_(allGames).map(game => game.releaseYear).sort().uniq().map(year => <option key={year} value={year}>{year}</option>).value()}
        </select>
      </div>
      <div className='col--md-4'>
        <button type='button' className='btn btn-primary btn-lg' onClick={searchGames}>Search Games<FontAwesomeIcon icon={faSearch}/></button>
      </div>
      </div>
    </div>
  )
}
/*<FontAwesomeIcon icon={faSearch}/>*/
export default App

