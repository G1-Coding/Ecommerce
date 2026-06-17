import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { bagData, hatData, manData, shoesData, womanData } from "../api/fetchapi";
import { discount } from "../components/method";
import { IoMdHeart } from "react-icons/io";
import { IoMdHeartEmpty } from "react-icons/io";

export default function SearchProduct() {
  const location = useLocation();
  const keyword = location.state || "";

  const [data, setData] = useState([]);
  const [colorHeart, setColorHeart] = useState([]);
  function clickHeart(index) {
    const nweColor = [...colorHeart];
    nweColor[index] = !nweColor[index];
    setColorHeart(nweColor);
  }

  useEffect(() => {
    Promise.all([manData(), womanData(), shoesData(), bagData(), hatData()]).then(
      ([man, woman, shoes, bags, hats]) => {
        const allProducts = [
          ...(man || []),
          ...(woman || []),
          ...(shoes || []),
          ...(bags || []),
          ...(hats || [])
        ];
        setData(allProducts);
      },
    );

    // manData().then((res) => {
    //   console.log(res)
    //   setData(res || []);
    // });
  }, []);

  console.log("keyword:", keyword);
  console.log("data:", data);

  const safeKeyword = keyword.toLowerCase().trim();

  const filterProduct = data.filter((item) =>
    (item.name || "").toLowerCase().includes(safeKeyword),
  );

  console.log("filtered:", filterProduct); // 🔥 IMPORTANT

  return (
    <div className="w-[90%] m-auto mt-10">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {filterProduct.length === 0 ? (
          <p>No Products Found 😭</p>
        ) : (
          filterProduct.map((item, index) => (
            <div
              key={item.id}
              className="shadow border-gray-200/40 rounded-md overflow-hidden group"
            >
              <img
                src={item.image.img}
                className="w-full transition-transform duration-300 group-hover:scale-105"
                alt=""
              />
              <div className="mt-2 ms-3 flex gap-[10px]">
                <p className="text-lg text-rose-500 font-semibold">
                  US ${discount(item.price).toFixed(2)}
                </p>
                <p className="text-sm mt-1 text-gray-500 line-through">
                  US ${item.price}
                </p>
              </div>
              <div className="mb-3 flex justify-between mx-3">
                <p className="hidden lg:block">{item.name}</p>
                <p className="block lg:hidden">
                  {item.name.substring(0, 10)}...
                </p>
                <div>
                  {colorHeart[index] ? (
                    <IoMdHeart
                      className="text-2xl text-red-500 transition duration-200"
                      onClick={() => clickHeart(index)}
                    />
                  ) : (
                    <IoMdHeartEmpty
                      className="text-2xl transition duration-200"
                      onClick={() => clickHeart(index)}
                    />
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
