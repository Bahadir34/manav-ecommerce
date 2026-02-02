import { featureList } from "@/utils/constants";
import React, { FC } from "react";

const Features: FC = () => {
  return (
    <section className="mt-10 mb-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {featureList.map((feature, key) => (
        <div
          key={key}
          className={`flex items-center gap-4 p-4 rounded-lg ${feature.color}`}
        >
          {feature.icon}
          <div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Features;
