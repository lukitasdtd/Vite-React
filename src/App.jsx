import React, { useState, useEffect } from 'react';
import './App.css';
import Logo from './assets/logo.png';

// Componente para mostrar una publicación individual
const PostCard = ({ post, currentIndex, totalPosts }) => {
  return (
    <div className="post-card">
      <h2 className="post-title">
        {post.title}
      </h2>
      <p className="post-body">
        {post.body}
      </p>
      <div className="post-meta">
        <span className="post-badge">
          Post #{post.id}
        </span>
        <h3 className="post-badge secondary">
          Usuario: {post.userId}
        </h3>
      </div>
    </div>
  );
};

// Componente de navegación
const NavigationButtons = ({ currentIndex, totalPosts, onNext, onPrev, loading }) => {
  return (
    <div className="navigation-container">
      <button 
        className="nav-button prev-button"
        onClick={onPrev}
        disabled={currentIndex === 0 || loading}
      >
        ← Anterior
      </button>
      
      <div className="nav-indicator">
        <span className="nav-text">
          {currentIndex + 1} / {totalPosts}
        </span>
      </div>
      
      <button 
        className="nav-button next-button"
        onClick={onNext}
        disabled={currentIndex === totalPosts - 1 || loading}
      >
        Siguiente →
      </button>
    </div>
  );
};

// Componente de Loading
const Loading = () => {
  return (
    <div className="loading-container">
      <div className="spinner-wrapper">
        <div className="spinner"></div>
        <div className="spinner spinner-top"></div>
      </div>
      <p className="loading-text">Cargando publicaciones...</p>
    </div>
  );
};

// Componente de Error
const ErrorMessage = ({ error }) => {
  return (
    <div className="error-container">
      <div className="error-box">
        <p className="error-title">¡Error al cargar los datos!</p>
        <p className="error-message">{error}</p>
      </div>
    </div>
  );
};

// Componente principal
const App = () => {
  // Estados para manejar los posts, loading y errores
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPostIndex, setCurrentPostIndex] = useState(0);

  // useEffect para cargar los datos cuando el componente se monta
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Simular delay de 2 segundos
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Petición a la API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        
        // Verificar si la respuesta es exitosa
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        
        // Convertir la respuesta a JSON
        const data = await response.json();
        

        
        // Actualizar el estado con los posts
        setPosts(data);
      } catch (err) {
        // Manejar errores
        setError(err.message || 'Ocurrió un error al cargar las publicaciones');
        console.error('Error fetching posts:', err);
      } finally {
        // Siempre desactivar el loading al final
        setLoading(false);
      }
    };

    // Llamar a la función para cargar los posts
    fetchPosts();
  }, []);

  // Función para ir al siguiente post
  const nextPost = () => {
    if (currentPostIndex < posts.length - 1) {
      setCurrentPostIndex(currentPostIndex + 1);
    }
  };

  // Función para ir al post anterior
  const prevPost = () => {
    if (currentPostIndex > 0) {
      setCurrentPostIndex(currentPostIndex - 1);
    }
  };

  // Renderizado condicional basado en los estados
  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage error={error} />;
  }

  // Renderizado principal cuando todo está bien
  return (
    <div className="app-container ">
      <div className="content-wrapper">
        {/* Header */}
        
        <header className="header">
          <h1 className="header-title">
            
            PUBLICACIONES DEL BLOG
          </h1>
        </header>

        {/* Contenido principal */}
        <main className="main-content">
          {posts.length > 0 ? (
            <>              
              {/* Post actual */}
              <div className="current-post-container">
                <PostCard 
                  post={posts[currentPostIndex]} 
                  currentIndex={currentPostIndex}
                  totalPosts={posts.length}
                />
              </div>
              
              {/* Navegación inferior */}
              <NavigationButtons 
                currentIndex={currentPostIndex}
                totalPosts={posts.length}
                onNext={nextPost}
                onPrev={prevPost}
                loading={loading}
              />
            </>
          ) : (
            <div className="empty-state">
              No hay publicaciones disponibles
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-divider"></div>
          <p className="footer-text">Datos obtenidos de JSONPlaceholder API</p>
          <img src={Logo} className="logo" width={120} alt='Logo ukitas' />
        </footer>
      </div>
    </div>
  );
};

export default App;