import TabsWidget from './components/TabsWidget';
import GalleryWidget from './components/GalleryWidget';

function App() {
  return (
    <div className="min-h-screen w-screen flex">
      {/* Left half: Blank (white) */}
      <div className="bg-[#191F27] w-1/2 h-screen"></div>
      {/* Right half: Widgets on colored background */}
      <div className="bg-[#191F27] w-1/2 h-screen flex flex-col justify-center items-center gap-10 px-12">
        <TabsWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}
export default App;
