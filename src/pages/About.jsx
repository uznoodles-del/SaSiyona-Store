function About() {
  return (
    <div className="p-4 pr-160">
        <div className="flex gap-5 ml-[600px]">
            <button className="bg-violet-900 hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 py-3 px-5 text-white rounded-[30px]">About Us</button>
            <button className="bg-violet-900 hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 py-3 px-5 text-white rounded-[30px]">Our Owners</button>
        </div>
      <div className="ml-[578px] p-10 text-center">
        <h1 className="bg-pink-800 py-3 rounded-[30px] text-white">About Us</h1>
      </div>
      <p className="text-lg ml-100 font-bold">
        Welcome to SaSiyona Store, where quality meets convenience. Since our founding, we have been dedicated to bringing you the best products, carefully selected to meet your lifestyle and needs.

Our mission is simple: to provide an exceptional shopping experience with products you can trust, outstanding customer service, and a commitment to innovation. Whether you’re looking for everyday essentials or special finds, we aim to make every visit enjoyable and effortless.

At SaSiyona Store, we believe shopping is more than just a transaction—it’s an experience.
      </p>
    </div>
  );
}

export default About;