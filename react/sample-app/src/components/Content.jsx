import Carousel from 'react-bootstrap/Carousel';

function ShowContent() {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&h=500&q=85"
          alt="Hiker enjoying a mountain landscape"
        />

        <Carousel.Caption>
          <h3>Find Your Mountain Escape</h3>
          <p>Step onto the trail and take in the quiet beauty of the mountains.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&h=500&q=85"
          alt="Alpine lake surrounded by mountains"
        />

        <Carousel.Caption>
          <h3>Discover Alpine Lakes</h3>
          <p>Unwind beside clear waters surrounded by dramatic peaks.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&h=500&q=85"
          alt="Scenic road through a travel destination"
        />

        <Carousel.Caption>
          <h3>Take the Scenic Route</h3>
          <p>Make the journey part of the adventure on a road through stunning landscapes.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default ShowContent;
