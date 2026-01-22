export default function WhyUs() {
  return (
    <div className="p-10 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="p-6 shadow rounded">
          <h3 className="font-bold">Best Quality</h3>
          <p>We sell only trusted brands</p>
        </div>
        <div className="p-6 shadow rounded">
          <h3 className="font-bold">Best Price</h3>
          <p>Direct from suppliers</p>
        </div>
        <div className="p-6 shadow rounded">
          <h3 className="font-bold">Expert Advice</h3>
          <p>We help you choose the right tiles</p>
        </div>
      </div>
    </div>
  );
}
