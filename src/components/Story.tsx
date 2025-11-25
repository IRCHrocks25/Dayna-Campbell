import storyImage from 'figma:asset/2d203588476bf6bd840ac053a9b323454d06645b.png';

export function Story() {
  return (
    <section id="about" className="relative bg-white py-16 lg:py-24 overflow-hidden">
      <img 
        src={storyImage}
        alt="Story section"
        className="w-full h-auto object-cover"
      />
    </section>
  );
}