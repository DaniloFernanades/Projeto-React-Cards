// 1. Importamos o CSS para estilização e nosso novo componente.
import './App.css'; // Supondo que os estilos do card estejam aqui.
import ProfileCard from './components/ProfileCard';

function App() {
  // 2. Nossos dados continuam sendo um simples array de objetos.
  const profilesData = [
    {   
        id: 1,
        imageUrl: 'https://avatars.githubusercontent.com/u/145223210?v=4',
        name: 'Danilo Fernandes',
        title: 'O cara da foto',
        link: 'https://github.com/DaniloFernanades'
    },    
    {
        id: 2,
        imageUrl: 'https://avatars.githubusercontent.com/u/130375368?v=4',
        name: 'Adeuvaldo Neto',
        title: 'Cara do front',
        link: 'https://github.com/NettoZk'
    },
    {
        id: 3,
        imageUrl: 'https://avatars.githubusercontent.com/u/199000141?v=4',
        name: 'Willian',
        title: 'Cara do Slide',
        link: 'https://github.com/araguaa'
    },
];

  // 3. A mágica do React: usamos .map() para transformar dados em componentes.
  return (
    <div className="App">
      <h1>PROFILES</h1>
      <div className="profiles-container">
        {profilesData.map(profile => (
          <ProfileCard
            key={profile.id} // Chave especial para o React otimizar a lista
            name={profile.name}
            title={profile.title}
            imageUrl={profile.imageUrl}
            link={profile.link}
          />
        ))}
      </div>
    </div>
  );
}

export default App;