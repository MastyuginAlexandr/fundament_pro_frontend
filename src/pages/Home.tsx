import { Link } from 'react-router-dom';
import '../styles/home.css';
import { assetPath } from '../utils/assets';

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1 className="home-title">ФундаментПро</h1>
        <h2 className="home-subtitle">
          Профессиональный расчёт свайных фундаментов
        </h2>
        <p className="home-description">
          Наш сервис предоставляет точные расчёты свайных фундаментов для различных типов грунта.
          Мы используем современные методы инженерных расчётов и учитываем все особенности грунтовых условий
          для обеспечения надёжности и долговечности вашего фундамента.
        </p>
        <div className="home-cta">
          <Link to="/soils" className="home-cta-button">
            Посмотреть типы грунтов
          </Link>
        </div>
      </div>

      <div className="home-features">
        <div className="home-feature">
          <img
            src={assetPath('images/feature1.jpg')}
            alt="Точные расчёты"
            className="home-feature-image"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <h3 className="home-feature-title">Точные расчёты</h3>
          <p className="home-feature-text">
            Используем проверенные методики расчёта несущей способности свайных фундаментов
            с учётом характеристик различных типов грунта.
          </p>
        </div>

        <div className="home-feature">
          <img
            src={assetPath('images/feature2.jpg')}
            alt="Различные типы грунта"
            className="home-feature-image"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <h3 className="home-feature-title">Различные типы грунта</h3>
          <p className="home-feature-text">
            Поддержка расчётов для песка, глины, суглинка и других типов грунта
            с различными показателями плотности и сопротивления.
          </p>
        </div>

        <div className="home-feature">
          <img
            src={assetPath('images/feature3.jpg')}
            alt="Профессиональный подход"
            className="home-feature-image"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <h3 className="home-feature-title">Профессиональный подход</h3>
          <p className="home-feature-text">
            Все расчёты выполняются с учётом действующих строительных норм и правил,
            обеспечивая безопасность и надёжность конструкций.
          </p>
        </div>
      </div>
    </div>
  );
}

