export default function Navbar() {
  return (
    <div className="flex justify-between p-4 shadow bg-white">
      <h1 className="text-xl font-bold text-orange-600">Hanuman Tiles</h1>
      <div className="space-x-4">
        <a href="#products">Products</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  );
}
