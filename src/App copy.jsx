
import { useState } from 'react'
import './App.css'

const games = [
  {
    id: 1,
    name: 'Grand Theft Auto V',
    genre: 'Action',
    type: 'PAID',
    price: '₹1,499',
    symbol: '01',
    description: 'Explore Los Santos in a massive open-world action adventure.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/271590/',
  },
  {
    id: 2,
    name: 'Cyberpunk 2077',
    genre: 'RPG',
    type: 'PAID',
    price: '₹2,999',
    symbol: '02',
    description: 'Become a mercenary in the futuristic city of Night City.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/1091500/',
  },
  {
    id: 3,
    name: 'Red Dead Redemption 2',
    genre: 'Adventure',
    type: 'PAID',
    price: '₹3,199',
    symbol: '03',
    description: 'Experience an epic western adventure in a living open world.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/1174180/',
  },
  {
    id: 4,
    name: 'Elden Ring',
    genre: 'RPG',
    type: 'PAID',
    price: '₹2,499',
    symbol: '04',
    description: 'Explore the Lands Between in a challenging fantasy adventure.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/1245620/',
  },
  {
    id: 5,
    name: 'Forza Horizon 5',
    genre: 'Racing',
    type: 'PAID',
    price: '₹2,499',
    symbol: '05',
    description: 'Race across the beautiful landscapes of Mexico.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/1551360/',
  },
  {
    id: 6,
    name: 'Counter-Strike 2',
    genre: 'Action',
    type: 'FREE',
    price: 'FREE',
    symbol: '06',
    description: 'Compete in tactical team-based multiplayer shooter matches.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/730/',
  },
  {
    id: 7,
    name: 'Warframe',
    genre: 'Action',
    type: 'FREE',
    price: 'FREE',
    symbol: '07',
    description: 'Become a powerful space warrior in this free online action game.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/230410/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/230410/',
  },
  {
    id: 8,
    name: 'Apex Legends',
    genre: 'Action',
    type: 'FREE',
    price: 'FREE',
    symbol: '08',
    description: 'Join a squad of legends in a fast-paced battle royale.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/1172470/',
  },
  {
    id: 9,
    name: 'THE FINALS',
    genre: 'Action',
    type: 'FREE',
    price: 'FREE',
    symbol: '09',
    description: 'Fight in a destructive team-based combat game show.',
    image: 'https://cdn.akamai.steamstatic.com/steam/apps/2073850/header.jpg',
    storeUrl: 'https://store.steampowered.com/app/2073850/',
  },
  {
    id: 10,
    name: 'Eclipse Protocol',
    genre: 'Action',
    type: 'ORIGINAL',
    price: 'COMING SOON',
    symbol: '10',
    description: 'An original LOKVEN universe. A mysterious signal is awakening.',
    image: null,
  },
  {
    id: 11,
    name: 'Beyond Infinity',
    genre: 'Adventure',
    type: 'ORIGINAL',
    price: 'COMING SOON',
    symbol: '11',
    description: 'Travel beyond known space and discover worlds never seen before.',
    image: null,
  },
]

const categories = [
  'All Games',
  'Paid Games',
  'Free Games',
  'Action',
  'Adventure',
  'RPG',
  'Racing',
  'LOKVEN Originals',
]

function BrandLogo() {
  return (
    <a className="brand" href="#home" aria-label="LOKVEN GAMES home">
      <img src="/lokven-logo.png" alt="LOKVEN GAMES" />
    </a>
  )
}

function App() {
  const [category, setCategory] = useState('All Games')
  const [wishlist, setWishlist] = useState([])
  const [search, setSearch] = useState('')
  const [selectedGame, setSelectedGame] = useState(null)

  const filteredGames = games.filter((game) => {
    const matchesCategory =
      category === 'All Games' ||
      (category === 'Paid Games' && game.type === 'PAID') ||
      (category === 'Free Games' && game.type === 'FREE') ||
      (category === 'LOKVEN Originals' && game.type === 'ORIGINAL') ||
      game.genre === category

    const matchesSearch = game.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  function toggleWishlist(id) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  function openGame(game) {
    setSelectedGame(game)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goBack() {
    setSelectedGame(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="lokven-games">
      <header className="topbar">
        <BrandLogo />

        <nav className="navigation">
          <a href="#worlds" onClick={goBack}>Explore</a>
          <a href="#worlds" onClick={goBack}>Worlds</a>
          <a href="#vault" onClick={goBack}>My Vault</a>
        </nav>

        <div className="top-actions">
          <span className="online-dot"></span>
          <span className="online-label">SYSTEM ONLINE</span>
          <button className="profile-button">OP</button>
        </div>
      </header>

      <main id="home">
        {selectedGame ? (
          <section className="game-detail">
            <button className="back-button" onClick={goBack}>
              ← BACK TO WORLDS
            </button>

            <div className="detail-panel">
              <div className="detail-art">
                {selectedGame.image ? (
                  <img
                    src={selectedGame.image}
                    alt={selectedGame.name}
                  />
                ) : (
                  <div className="detail-original-art">
                    <span>{selectedGame.id === 10 ? '◈' : '✧'}</span>
                    <p>LOKVEN ORIGINAL</p>
                  </div>
                )}
              </div>

              <div className="detail-copy">
                <p className="eyebrow">
                  LOKVEN / RIFT {selectedGame.symbol}
                </p>

                <span className={`game-type type-${selectedGame.type.toLowerCase()}`}>
                  {selectedGame.type === 'FREE'
                    ? 'FREE TO PLAY'
                    : selectedGame.type === 'ORIGINAL'
                      ? 'LOKVEN ORIGINAL'
                      : 'PREMIUM GAME'}
                </span>

                <h1>{selectedGame.name}</h1>

                <p className="detail-genre">
                  {selectedGame.genre} / DIGITAL WORLD
                </p>

                <p className="detail-description">
                  {selectedGame.description}
                </p>

                <div className="detail-price">
                  {selectedGame.price}
                </div>

                <div className="detail-actions">
                  <button
                    className="detail-wishlist"
                    onClick={() => toggleWishlist(selectedGame.id)}
                  >
                    {wishlist.includes(selectedGame.id)
                      ? '♥ SAVED TO VAULT'
                      : '♡ ADD TO VAULT'}
                  </button>

                  {selectedGame.storeUrl ? (
                    <a
                      className="detail-buy"
                      href={selectedGame.storeUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {selectedGame.type === 'FREE'
                        ? 'GET GAME ↗'
                        : 'VIEW ON STEAM ↗'}
                    </a>
                  ) : (
                    <button className="detail-buy" disabled>
                      COMING SOON
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section className="rift-hero">
              <div className="hero-orbit orbit-one"></div>
              <div className="hero-orbit orbit-two"></div>

              <div className="portal">
                <div className="portal-core"></div>
              </div>

              <div className="hero-copy">
                <p className="eyebrow">LOKVEN / DIMENSION 001</p>

                <h1>
                  BEYOND
                  <br />
                  THE <span>GAME.</span>
                </h1>

                <p className="hero-text">
                  Worlds waiting to be discovered.
                  Adventures waiting to be lived.
                  Your next dimension starts here.
                </p>

                <a href="#worlds" className="rift-button">
                  ENTER THE RIFT <span>↗</span>
                </a>
              </div>

              <div className="rift-coordinate">
                <span>RIFT COORDINATES</span>
                <strong>09.28 / 77.41</strong>
              </div>

              <div className="hero-index">
                <span>01</span> / 11
              </div>
            </section>

            <section className="signal-bar">
              <span>✦ DISCOVER NEW WORLDS</span>
              <span>✦ BUILD YOUR VAULT</span>
              <span>✦ DEFINE YOUR UNIVERSE</span>
            </section>

            <section className="world-section" id="worlds">
              <div className="section-top">
                <div>
                  <p className="eyebrow">THE MULTIVERSE / 001</p>
                  <h2>World Signals<span>.</span></h2>
                  <p className="section-description">
                    Choose a direction. Find your next obsession.
                  </p>
                </div>

                <div className="world-count">
                  <strong>
                    {String(filteredGames.length).padStart(2, '0')}
                  </strong>
                  <span>WORLDS DETECTED</span>
                </div>
              </div>

              <div className="world-controls">
                <div className="categories">
                  {categories.map((item) => (
                    <button
                      key={item}
                      className={
                        category === item ? 'category active' : 'category'
                      }
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <input
                  className="search-box"
                  placeholder="Search worlds..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <div className="world-grid">
                {filteredGames.map((game) => (
                  <article
                    className={`world-card world-${game.id}`}
                    key={game.id}
                    onClick={() => openGame(game)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') openGame(game)
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="world-art">
                      {game.image ? (
                        <img
                          className="game-cover"
                          src={game.image}
                          alt={`${game.name} cover`}
                          loading="lazy"
                        />
                      ) : (
                        <span className="art-symbol">
                          {game.id === 10 ? '◈' : '✧'}
                        </span>
                      )}

                      <span className="world-number">
                        RIFT / {game.symbol}
                      </span>

                      <button
                        className="wish-button"
                        onClick={(event) => {
                          event.stopPropagation()
                          toggleWishlist(game.id)
                        }}
                        aria-label="Toggle wishlist"
                      >
                        {wishlist.includes(game.id) ? '♥' : '♡'}
                      </button>

                      <span className="art-label">
                        {game.type === 'FREE'
                          ? 'FREE TO PLAY'
                          : game.type === 'ORIGINAL'
                            ? 'LOKVEN ORIGINAL'
                            : 'REAL GAME'}
                      </span>
                    </div>

                    <div className="world-info">
                      <div>
                        <h3>{game.name}</h3>
                        <p>{game.genre.toUpperCase()} / DIGITAL WORLD</p>
                      </div>
                      <strong>{game.price}</strong>
                    </div>
                  </article>
                ))}
              </div>

              {filteredGames.length === 0 && (
                <p className="empty-message">
                  No worlds found. Try another search.
                </p>
              )}
            </section>

            <section className="vault-section" id="vault">
              <div>
                <p className="eyebrow">YOUR PERSONAL DIMENSION</p>
                <h2>Your Vault<span>.</span></h2>
                <p>
                  Your collection is waiting.
                  Save worlds you want to explore.
                </p>
              </div>

              <div className="vault-stat">
                <strong>
                  {wishlist.length.toString().padStart(2, '0')}
                </strong>
                <span>WORLDS SAVED</span>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <BrandLogo />
        <p>BEYOND THE GAME.</p>
        <span>© 2026 LOKVEN GAMES</span>
      </footer>
    </div>
  )
}

export default App
