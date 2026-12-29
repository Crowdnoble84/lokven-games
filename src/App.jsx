
import { useEffect, useState } from 'react'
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

function BrandLogo({ onHome }) {
  return (
    <a
      className="brand"
      href="#home"
      aria-label="LOKVEN GAMES home"
      onClick={(event) => {
        event.preventDefault()
        onHome()
      }}
    >
      <img src="/lokven-logo.png" alt="LOKVEN GAMES" />
    </a>
  )
}

function App() {
  const [category, setCategory] = useState('All Games')

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('lokven-wishlist')
      const parsed = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  const [search, setSearch] = useState('')
  const [genreFilter, setGenreFilter] = useState('All Genres')
  const [typeFilter, setTypeFilter] = useState('All Types')
  const [sortBy, setSortBy] = useState('featured')
  const [profileOpen, setProfileOpen] = useState(false)
  const [profileName, setProfileName] = useState(() => {
    try {
      return localStorage.getItem('lokven-profile-name') || 'Player One'
    } catch {
      return 'Player One'
    }
  })
  const [profileDraft, setProfileDraft] = useState(profileName)
  const [selectedGame, setSelectedGame] = useState(null)
  const [pendingSection, setPendingSection] = useState('home')
  const [navigationTick, setNavigationTick] = useState(0)

  useEffect(() => {
    try {
      localStorage.setItem('lokven-wishlist', JSON.stringify(wishlist))
    } catch {
      // Wishlist remains usable for this session if storage is unavailable.
    }
  }, [wishlist])

  useEffect(() => {
    if (!profileOpen) return

    function handleEscape(event) {
      if (event.key === 'Escape') setProfileOpen(false)
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [profileOpen])

  useEffect(() => {
    if (selectedGame) return

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(pendingSection)

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [pendingSection, selectedGame, navigationTick])

  const filteredGames = games
    .filter((game) => {
      const matchesCategory =
        category === 'All Games' ||
        (category === 'Paid Games' && game.type === 'PAID') ||
        (category === 'Free Games' && game.type === 'FREE') ||
        (category === 'LOKVEN Originals' && game.type === 'ORIGINAL') ||
        game.genre === category

      const searchableText = `${game.name} ${game.genre} ${game.description} ${game.type}`.toLowerCase()
      const matchesSearch = searchableText.includes(search.trim().toLowerCase())
      const matchesGenre = genreFilter === 'All Genres' || game.genre === genreFilter
      const matchesType = typeFilter === 'All Types' || game.type === typeFilter

      return matchesCategory && matchesSearch && matchesGenre && matchesType
    })
    .sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name)
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name)
      if (sortBy === 'price-low') {
        const price = (game) => game.type === 'FREE' ? 0 : game.type === 'ORIGINAL' ? Infinity : Number(game.price.replace(/[^0-9]/g, ''))
        return price(a) - price(b)
      }
      if (sortBy === 'price-high') {
        const price = (game) => game.type === 'FREE' ? 0 : game.type === 'ORIGINAL' ? Infinity : Number(game.price.replace(/[^0-9]/g, ''))
        return price(b) - price(a)
      }
      return a.id - b.id
    })

  function clearGameFilters() {
    setCategory('All Games')
    setSearch('')
    setGenreFilter('All Genres')
    setTypeFilter('All Types')
    setSortBy('featured')
  }

  const savedGames = games.filter((game) => wishlist.includes(game.id))

  function toggleWishlist(id) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  function saveProfile() {
    const nextName = profileDraft.trim().slice(0, 24) || 'Player One'
    setProfileName(nextName)
    setProfileDraft(nextName)
    try {
      localStorage.setItem('lokven-profile-name', nextName)
    } catch {
      // The profile name remains available for this session.
    }
    setProfileOpen(false)
  }

  function navigate(sectionId) {
    setSelectedGame(null)
    setPendingSection(sectionId)
    setNavigationTick((current) => current + 1)
  }

  function openGame(game) {
    setSelectedGame(game)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goBack() {
    setSelectedGame(null)
    setPendingSection('worlds')
  }

  return (
    <div className="lokven-games" id="home">
      <header className="topbar">
        <BrandLogo onHome={() => navigate('home')} />

        <nav className="navigation">
          <a href="#worlds" onClick={(event) => {
            event.preventDefault()
            navigate('worlds')
          }}>
            Explore
          </a>

          <a href="#worlds" onClick={(event) => {
            event.preventDefault()
            navigate('worlds')
          }}>
            Worlds
          </a>

          <a href="#free-games" onClick={(event) => {
            event.preventDefault()
            navigate('free-games')
          }}>
            Free Games
          </a>

          <a href="#vault" onClick={(event) => {
            event.preventDefault()
            navigate('vault')
          }}>
            My Vault
          </a>

          <a href="#command" onClick={(event) => {
            event.preventDefault()
            navigate('command')
          }}>
            Command Deck
          </a>
        </nav>

        <div className="top-actions">
          <span className="online-dot" />
          <span className="online-label">RIFT ONLINE</span>
          <button
            className="profile-button"
            aria-label="Open player profile"
            title="Player profile"
            onClick={() => {
              setProfileDraft(profileName)
              setProfileOpen(true)
            }}
          >
            {profileName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
          </button>
        </div>
      </header>

      <main>
        {selectedGame ? (
          <section className="game-detail detail-upgraded">
            <button className="back-button" onClick={goBack}>
              ← BACK TO WORLDS
            </button>

            <div className="detail-hero-v2">
              <div className="detail-art-v2">
                {selectedGame.image ? (
                  <img src={selectedGame.image} alt={selectedGame.name} />
                ) : (
                  <div className="detail-original-art">
                    <span>{selectedGame.id === 10 ? '◈' : '✧'}</span>
                    <p>LOKVEN ORIGINAL</p>
                  </div>
                )}

                <div className="detail-art-overlay">
                  <span>LOKVEN / RIFT {selectedGame.symbol}</span>
                  <span>WORLD FILE / {selectedGame.id}</span>
                </div>
              </div>

              <div className="detail-heading-v2">
                <p className="eyebrow">WORLD DATABASE / GAME PROFILE</p>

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

                <div className="detail-price-v2">
                  <span>ACCESS PRICE</span>
                  <strong>{selectedGame.price}</strong>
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
                      rel="noopener noreferrer"
                    >
                      OFFICIAL STORE ↗
                    </a>
                  ) : (
                    <button className="detail-buy" disabled>
                      NOT RELEASED YET
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="detail-information">
              <section className="detail-info-card">
                <p className="eyebrow">01 / OVERVIEW</p>
                <h2>About this world<span>.</span></h2>
                <p>{selectedGame.description}</p>
                <p>
                  Enter this world through its official store. Availability,
                  editions, pricing and additional game information may vary
                  by region and platform.
                </p>
              </section>

              <section className="detail-info-card">
                <p className="eyebrow">02 / WORLD DATA</p>
                <h2>Game information<span>.</span></h2>

                <div className="detail-data-list">
                  <div>
                    <span>GAME TITLE</span>
                    <strong>{selectedGame.name}</strong>
                  </div>
                  <div>
                    <span>GENRE</span>
                    <strong>{selectedGame.genre}</strong>
                  </div>
                  <div>
                    <span>ACCESS TYPE</span>
                    <strong>
                      {selectedGame.type === 'ORIGINAL'
                        ? 'LOKVEN ORIGINAL'
                        : selectedGame.type === 'FREE'
                          ? 'FREE TO PLAY'
                          : 'PAID GAME'}
                    </strong>
                  </div>
                  <div>
                    <span>RIFT IDENTIFIER</span>
                    <strong>{selectedGame.symbol}</strong>
                  </div>
                </div>
              </section>
            </div>

            <section className="detail-gallery-v2">
              <div>
                <p className="eyebrow">03 / VISUAL ARCHIVE</p>
                <h2>World gallery<span>.</span></h2>
                <p>
                  Additional screenshots and gameplay media have not been
                  added to this game profile yet.
                </p>
              </div>

              <div className="gallery-empty">
                <span>◈</span>
                <strong>MEDIA ARCHIVE</strong>
                <small>ADDITIONAL IMAGES NOT AVAILABLE</small>
              </div>
            </section>

            <section className="detail-requirements">
              <div>
                <p className="eyebrow">04 / SYSTEM COMPATIBILITY</p>
                <h2>PC requirements<span>.</span></h2>
                <p>
                  Check the official store page for the latest minimum and
                  recommended PC system requirements before purchasing or
                  installing the game.
                </p>
              </div>

              {selectedGame.storeUrl ? (
                <a
                  href={selectedGame.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VIEW OFFICIAL REQUIREMENTS ↗
                </a>
              ) : (
                <span className="requirements-unavailable">
                  DETAILS NOT AVAILABLE YET
                </span>
              )}
            </section>

            <div className="detail-bottom-note">
              <span>LOKVEN GAMES / WORLD DATABASE</span>
              <span>RIFT {selectedGame.symbol} / END OF FILE</span>
            </div>
          </section>
        ) : (
          <>
            <section className="rift-hero">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />

              <div className="portal">
                <div className="portal-core" />
              </div>

              <div className="hero-copy">
                <p className="eyebrow">LOKVEN / THE RIFT SYSTEM</p>

                <h1>
                  ENTER
                  <br />
                  THE <span>UNKNOWN.</span>
                </h1>

                <p className="hero-text">
                  One gateway. Infinite worlds.
                  Discover new adventures and build your own universe.
                </p>

                <a
                  href="#worlds"
                  className="rift-button"
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('worlds')
                  }}
                >
                  OPEN WORLD GATE <span>↗</span>
                </a>
              </div>

              <div className="rift-coordinate">
                <span>GATEWAY STATUS</span>
                <strong>STABLE / 001</strong>
              </div>

              <div className="hero-index">
                <span>RIFT</span> / 001
              </div>
            </section>

            <section className="rift-dashboard" id="command">
              <div className="dashboard-heading">
                <div>
                  <p className="eyebrow">SYSTEM CONTROL / OVERVIEW</p>
                  <h2>Command Deck<span>.</span></h2>
                </div>

                <span className="system-status">● SYSTEM READY</span>
              </div>

              <div className="dashboard-grid">
                <article className="dashboard-card">
                  <span className="dashboard-icon">◈</span>
                  <p>DISCOVERED WORLDS</p>
                  <strong>{String(games.length).padStart(2, '0')}</strong>
                  <span className="dashboard-caption">Worlds in catalogue</span>
                </article>

                <article className="dashboard-card">
                  <span className="dashboard-icon">♡</span>
                  <p>YOUR VAULT</p>
                  <strong>{String(wishlist.length).padStart(2, '0')}</strong>
                  <span className="dashboard-caption">Saved worlds</span>
                </article>

                <article className="dashboard-card">
                  <span className="dashboard-icon">⇩</span>
                  <p>DOWNLOAD CORE</p>
                  <strong>OFFLINE</strong>
                  <span className="dashboard-caption">No game files published</span>
                </article>
              </div>

              <div className="download-core">
                <div className="core-symbol">◉</div>

                <div className="core-copy">
                  <p className="eyebrow">LOKVEN / DOWNLOAD CORE</p>
                  <h3>Your next world starts here.</h3>
                  <p>
                    The download system is being prepared.
                    Direct downloads will appear when authorized
                    game files are hosted.
                  </p>
                </div>

                <span className="core-status">AWAITING FILES</span>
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
                  <h2>Rift Library<span>.</span></h2>
                  <p className="section-description">
                    Choose a direction. Find your next obsession.
                  </p>
                </div>

                <div className="world-count">
                  <strong>{String(filteredGames.length).padStart(2, '0')}</strong>
                  <span>WORLDS DETECTED</span>
                </div>
              </div>

              <div className="world-controls">
                <div className="categories">
                  {categories.map((item) => (
                    <button
                      key={item}
                      className={category === item ? 'category active' : 'category'}
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <input
                  className="search-box"
                  type="search"
                  aria-label="Search games"
                  placeholder="Search name, genre, description..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <div className="game-filter-panel">
                <div className="game-filter-heading">
                  <div>
                    <span className="filter-overline">REFINE YOUR SEARCH</span>
                    <strong>Find your next world</strong>
                  </div>
                  <span className="filter-results">{filteredGames.length} / {games.length} WORLDS</span>
                </div>

                <div className="game-filter-controls">
                  <label className="filter-field">
                    <span>GENRE</span>
                    <select value={genreFilter} onChange={(event) => setGenreFilter(event.target.value)}>
                      <option>All Genres</option>
                      <option>Action</option>
                      <option>Adventure</option>
                      <option>RPG</option>
                      <option>Racing</option>
                    </select>
                  </label>

                  <label className="filter-field">
                    <span>ACCESS</span>
                    <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
                      <option value="All Types">All Types</option>
                      <option value="FREE">Free to Play</option>
                      <option value="PAID">Paid Games</option>
                      <option value="ORIGINAL">LOKVEN Originals</option>
                    </select>
                  </label>

                  <label className="filter-field">
                    <span>SORT BY</span>
                    <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                      <option value="featured">Featured</option>
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </label>

                  <button className="clear-filters-button" onClick={clearGameFilters}>
                    RESET FILTERS <span>↺</span>
                  </button>
                </div>
              </div>

              <div className="world-grid">
                {filteredGames.map((game) => (
                  <article
                    className={`world-card world-${game.id}`}
                    key={game.id}
                    onClick={() => openGame(game)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        openGame(game)
                      }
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

                      <span className="world-number">RIFT / {game.symbol}</span>

                      <button
                        className="wish-button"
                        onClick={(event) => {
                          event.stopPropagation()
                          toggleWishlist(game.id)
                        }}
                        aria-label={`Save ${game.name} to vault`}
                      >
                        {wishlist.includes(game.id) ? '♥' : '♡'}
                      </button>

                      <span className="art-label">
                        {game.type === 'FREE'
                          ? 'FREE TO PLAY'
                          : game.type === 'ORIGINAL'
                            ? 'LOKVEN ORIGINAL'
                            : 'PREMIUM GAME'}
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

            <section className="free-games-section" id="free-games">
              <div className="free-games-heading">
                <div>
                  <p className="eyebrow">OPEN ACCESS / ZERO COST</p>
                  <h2>Free worlds<span>.</span></h2>
                  <p>Jump into the action. No purchase required to play.</p>
                </div>
                <div className="free-games-count">
                  <strong>{String(games.filter((game) => game.type === 'FREE').length).padStart(2, '0')}</strong>
                  <span>FREE WORLDS</span>
                </div>
              </div>

              <div className="free-featured">
                <img
                  src={games.find((game) => game.id === 7)?.image}
                  alt="Warframe game artwork"
                  loading="lazy"
                />
                <div className="free-featured-overlay" />
                <div className="free-featured-copy">
                  <span className="free-kicker">FEATURED FREE WORLD / 001</span>
                  <h3>WARFRAME</h3>
                  <p>Become a powerful space warrior in a fast-paced science-fiction action universe.</p>
                  <div className="free-featured-actions">
                    <button onClick={() => openGame(games.find((game) => game.id === 7))}>
                      EXPLORE GAME
                    </button>
                    <a href="https://store.steampowered.com/app/230410/" target="_blank" rel="noopener noreferrer">
                      GET IT FREE ↗
                    </a>
                  </div>
                </div>
                <span className="free-featured-tag">FREE TO PLAY</span>
              </div>

              <div className="free-games-grid">
                {games.filter((game) => game.type === 'FREE').map((game) => (
                  <article className="free-game-card" key={game.id}>
                    <button
                      className="free-game-art"
                      onClick={() => openGame(game)}
                      aria-label={`View ${game.name}`}
                    >
                      <img src={game.image} alt={`${game.name} artwork`} loading="lazy" />
                      <span>FREE TO PLAY</span>
                    </button>
                    <div className="free-game-info">
                      <div>
                        <h3>{game.name}</h3>
                        <p>{game.genre.toUpperCase()} / FREE WORLD</p>
                      </div>
                      <a href={game.storeUrl} target="_blank" rel="noopener noreferrer">
                        GET GAME ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="vault-section vault-section-upgraded" id="vault">
              <div className="vault-heading">
                <div className="vault-intro">
                  <p className="eyebrow">YOUR PERSONAL DIMENSION</p>
                  <h2>Your Vault<span>.</span></h2>
                  <p>
                    Your collection, in one place. Keep track of the worlds
                    you want to explore next.
                  </p>
                </div>

                <div className="vault-stat">
                  <strong>{String(wishlist.length).padStart(2, '0')}</strong>
                  <span>WORLDS SAVED</span>
                </div>
              </div>

              {savedGames.length > 0 ? (
                <div className="vault-library">
                  {savedGames.map((game) => (
                    <article className="vault-game-card" key={game.id}>
                      <button
                        className="vault-game-art"
                        onClick={() => openGame(game)}
                        aria-label={`Open ${game.name}`}
                      >
                        {game.image ? (
                          <img src={game.image} alt={`${game.name} artwork`} loading="lazy" />
                        ) : (
                          <span className="vault-original-art">
                            {game.id === 10 ? '◈' : '✧'}
                          </span>
                        )}
                        <span className="vault-art-tag">
                          {game.type === 'FREE'
                            ? 'FREE TO PLAY'
                            : game.type === 'ORIGINAL'
                              ? 'LOKVEN ORIGINAL'
                              : 'PREMIUM GAME'}
                        </span>
                      </button>

                      <div className="vault-game-details">
                        <div>
                          <h3>{game.name}</h3>
                          <p>{game.genre.toUpperCase()} / {game.price}</p>
                        </div>
                        <div className="vault-card-actions">
                          <button className="vault-open-button" onClick={() => openGame(game)}>
                            VIEW WORLD ↗
                          </button>
                          <button
                            className="vault-remove-button"
                            onClick={() => toggleWishlist(game.id)}
                            aria-label={`Remove ${game.name} from vault`}
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="vault-empty-state">
                  <span className="vault-empty-icon">♡</span>
                  <div>
                    <strong>Your vault is empty.</strong>
                    <p>Explore the Rift Library and save a game to add it here.</p>
                  </div>
                  <button onClick={() => navigate('worlds')}>EXPLORE WORLDS ↗</button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {profileOpen && (
        <div
          className="profile-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setProfileOpen(false)
          }}
        >
          <section
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-title"
          >
            <button
              className="profile-close"
              onClick={() => setProfileOpen(false)}
              aria-label="Close profile"
            >
              ×
            </button>

            <p className="eyebrow">LOKVEN / PLAYER IDENTITY</p>
            <div className="profile-avatar-large">
              {profileName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <h2 id="profile-title">{profileName}<span>.</span></h2>
            <p className="profile-subtitle">YOUR LOCAL PLAYER PROFILE</p>

            <label className="profile-name-field">
              <span>DISPLAY NAME</span>
              <input
                type="text"
                maxLength={24}
                value={profileDraft}
                onChange={(event) => setProfileDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') saveProfile()
                }}
                placeholder="Enter your player name"
              />
            </label>

            <div className="profile-stats">
              <div>
                <strong>{String(wishlist.length).padStart(2, '0')}</strong>
                <span>SAVED WORLDS</span>
              </div>
              <div>
                <strong>{String(games.length).padStart(2, '0')}</strong>
                <span>CATALOGUE WORLDS</span>
              </div>
              <div>
                <strong>LOCAL</strong>
                <span>PROFILE MODE</span>
              </div>
            </div>

            <div className="profile-actions">
              <button className="profile-save" onClick={saveProfile}>SAVE PROFILE</button>
              <button
                className="profile-vault-link"
                onClick={() => {
                  setProfileOpen(false)
                  navigate('vault')
                }}
              >
                OPEN MY VAULT ↗
              </button>
            </div>
            <p className="profile-note">
              This profile is saved only in this browser on this device. It is not an online account or sign-in system.
            </p>
          </section>
        </div>
      )}

      <footer className="footer">
        <BrandLogo onHome={() => navigate('home')} />
        <p>BEYOND THE GAME.</p>
        <span>© 2026 LOKVEN GAMES</span>
      </footer>
    </div>
  )
}

export default App
