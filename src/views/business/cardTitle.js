import React from "react";

const cardTitle = ({
  card_title,
  card_value,
  card_subtitle,
  card_Link,
  card_title_class,
  card_Link_class,
  card_subtitle_class,
  card_subtitle_block
}) => {
  return (
    <div>
      <div className="header-title">
        <div className="blk-1">
          <h4 className={`ib-tx-fifth mb-0 ${card_title_class}`}>
            {card_title}
            <span className="font-weight-bold ml-25">{card_value}</span> 
          </h4>
        </div>
        <div className={`blk-2 ${card_subtitle_block}`}>
          {" "}
          <h5 className="ib-tx-fifth mb-0">
            <span className={`ib-tx-fifth ${card_subtitle_class}`}>
              {card_subtitle}{" "}
            </span>
            <span className={`${card_Link_class}`}>{card_Link}</span>{" "}
          </h5>
        </div>
      </div>
    </div>
  );
};

export default cardTitle;
