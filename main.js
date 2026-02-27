function getMovies() {
      return new Promise(function(resolve) {

        setTimeout(function() {

          const movies = [
            { id: 1, title: "InceptiOn",           genre: "Sci-Fi",  watched: false, releaseYear: 2010 },
            { id: 2, title: "The WhAle",            genre: "Drama",   watched: true,  releaseYear: 2022 },
            { id: 3, title: "ThE Shinning",         genre: "Terror",  watched: false, releaseYear: 1980 },
            { id: 4, title: "AmAdeUs",              genre: "Drama",   watched: false, releaseYear: 1984 },
            { id: 5, title: "ThEre WilL Be blooD",  genre: "Drama",   watched: true,  releaseYear: 2007 },
          ];

          resolve(movies); 

        }, 1500); 

      });
    }
 function corregirTitulo(titulo) {
      return titulo
        .toLowerCase()           
        .split(' ')              
        .map(function(palabra) {
          return palabra.charAt(0).toUpperCase() + palabra.slice(1);
        
        })
        .join(' ');              
    }


    async function initApp() {

      try {

       
        const peliculasCrudas = await getMovies();

        document.getElementById('mensaje-carga').style.display = 'none';

        const peliculas = peliculasCrudas.map(function(pelicula) {
          return {
            id:          pelicula.id,
            title:       corregirTitulo(pelicula.title),  
            genre:       pelicula.genre,
            watched:     pelicula.watched,
            releaseYear: pelicula.releaseYear,
            type:        pelicula.releaseYear < 2000 ? "Classic" : "Modern" 
          };
        });

        peliculas.forEach(function(pelicula) {

          const tarjeta = document.createElement('div');
          tarjeta.classList.add('tarjeta');

          if (pelicula.watched) {
            tarjeta.classList.add('vista');
          }

          tarjeta.innerHTML = `
            <h2>${pelicula.title}</h2>
            <p>${pelicula.genre}</p>
            <p>${pelicula.releaseYear}</p>
            <p>${pelicula.type}</p>
            <p id="estado-${pelicula.id}">
              ${pelicula.watched ? 'Vista' : 'Pendiente'}
            </p>
            <button id="btn-${pelicula.id}" ${pelicula.watched ? 'disabled' : ''}>
              ${pelicula.watched ? 'Ya vista' : 'Marcar como vista'}
            </button>
          `;

          const boton = tarjeta.querySelector(`#btn-${pelicula.id}`);

          boton.addEventListener('click', function() {

            pelicula.watched = true;

            tarjeta.classList.add('vista');
            document.getElementById(`estado-${pelicula.id}`).textContent = 'Vista';
            boton.textContent  = 'Ya vista';
            boton.disabled     = true;

          });

          document.getElementById('movie-container').appendChild(tarjeta);

        });

      } catch (error) {

        document.getElementById('mensaje-carga').textContent = 'Error al cargar las películas.';
        console.error(error);
      }

    }

    initApp();