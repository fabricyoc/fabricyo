import styles from './Home.module.css';
import Header from '../../components/ui/Header';
import BannerHome from '../../components/ui/BannerHome';
import Container from '../../components/ui/Container';

function Home() {
  return (
    <>
      <Header />
      <Container>
        <BannerHome />
      </Container>
    </>
  );
}

export default Home;