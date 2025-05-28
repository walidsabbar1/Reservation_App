// Home.jsx
import React from 'react';
import homeimage from '../assets/images/slider-dec.png';
import { Link } from "react-router-dom";
import trust from '../assets/images/trust.png';
import premium from '../assets/images/premium.png';

const Home = () => {
  return (
    <>
      <div className="main-banner wow fadeIn" id="top" data-wow-duration="1s" data-wow-delay="0.5s">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="row">
                <div className="col-lg-6 align-self-center">
                  <div className="left-content show-up header-text wow fadeInLeft" data-wow-duration="1s" data-wow-delay="1s">
                    <div className="row">
                      <div className="col-lg-12">
                        <h2>Réservez le Local Parfait pour Votre Événement</h2>
                        <p>Des salles de fête aux terrains de sport, en passant par les salles de conférence, trouvez l'espace idéal pour tous vos besoins.</p>
                        <div className="main-blue-button">
                          <Link to="/booking">Découvrir les Locaux</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="right-image wow fadeInRight" data-wow-duration="1s" data-wow-delay="0.5s">
                    <img src={homeimage} alt="Plateforme de réservation de locaux" style={{marginLeft:"80px", marginTop:"-100px"}}/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="services" className="services section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="section-heading wow fadeInDown" data-wow-duration="1s" data-wow-delay="0.5s">
                <h4>Découvrez Nos <em>Services Premium</em></h4>
                <img src={premium} alt="décoration" />
                <p>Une plateforme complète pour trouver, comparer et réserver des espaces adaptés à tous vos événements professionnels et personnels.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="service-item first-service">
                <div className="icon"></div>
                <h4>Réservation Facile</h4>
                <p>Réservez votre local en quelques clics avec notre système de réservation intuitif et sécurisé.</p>
                <div className="text-button">
                  <Link to="/booking">Réserver Maintenant <i className="fa fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="service-item second-service">
                <div className="icon"></div>
                <h4>Large Choix de Locaux</h4>
                <p>Des espaces variés pour tous types d'événements : fêtes, sports, conférences, et plus encore.</p>
                <div className="text-button">
                  <Link to="/booking">Découvrir <i className="fa fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="service-item third-service">
                <div className="icon"></div>
                <h4>Équipements Premium</h4>
                <p>Des locaux entièrement équipés avec WiFi, climatisation, systèmes audio/vidéo et plus encore.</p>
                <div className="text-button">
                  <Link to="/booking">Voir les Équipements <i className="fa fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="service-item fourth-service">
                <div className="icon"></div>
                <h4>Support 24/7</h4>
                <p>Notre équipe est disponible à tout moment pour vous assister dans votre recherche et réservation.</p>
                <div className="text-button">
                  <Link to="/contact">Nous Contacter <i className="fa fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      

      {/* Modal */}
      <div id="modal" className="popupContainer" style={{display:'none'}}>
        {/* Modal content can be added if needed */}
      </div>
    </>
  );
};

export default Home;