/* {this.state.expandedRows.includes(item.model._id) ? (
                            <>
                              {item &&
                                item.sub_summaries.map((value, idx) => (
                                  <>
                                    <tr className={`sub-tr `}>
                                      <td className="center-align business-name-column">
                                        <BusinessName_clm
                                          bi_cls="main"
                                          ac_block="d-none"
                                          plus_block=""
                                          user_image_blk="d-none"
                                          soacialIcons={ComonIcons.facebook}
                                          plus_click={this.plustoggle}
                                          data={
                                            value && value.model
                                              ? value.model.name
                                              : ""
                                          }
                                        />
                                      </td>
                                      <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                                        <Value_round_column
                                          valueClass="nrm"
                                          value="$44 ,410"
                                        />
                                      </td>
                                      <td className="common-clm monthly-budget-clm span-1">
                                        <div className="progress-bar-wrapper">
                                          <div className="progress-bar-block d-flex align-items-center">
                                            <Progress value="50" />
                                            <span className="percentage">
                                              50%
                                            </span>
                                            <div className="value-blk">
                                              $25,225
                                            </div>
                                            <div className="increase-value red">
                                              100%
                                            </div>
                                            <div className="decrease-value red">
                                              -32%
                                            </div>
                                          </div>
                                        </div>
                                      </td>

                                      <td className="text-center common-clm daily-spend-clm span-2 value-round-column">
                                        <Value_round_column
                                          customClass="d-none"
                                          valueClass="ib-tx-fifth"
                                          value="$1410"
                                        />
                                      </td>
                                      <td className="text-center common-clm  daily-spend-clm span-1">
                                        <div className="position-relative">
                                          <div className="value-blk">$319</div>
                                          <div className="increase-value red">
                                            100%
                                          </div>
                                          <div className="decrease-value red">
                                            -32%
                                          </div>
                                        </div>
                                      </td>

                                      <td className="text-center common-clm  performance-clm span-1">
                                        Rev/Cost
                                      </td>
                                      <td className="text-center common-clm  performance-clm span-2">
                                        $41,970
                                      </td>
                                      <td className="text-center common-clm performance-clm span-3 value-round-column">
                                        <Value_round_column
                                          // customClass="d-none"
                                          valueClass="ib-tx-fifth w-auto"
                                          value="1.3"
                                        />
                                      </td>
                                      <td className="text-center common-clm performance-clm span-4 current-column">
                                        Current
                                      </td>

                                      <td className="text-center common-clm action-clm checked-clm value-round-column">
                                        {ComonIcons.checked_lt}
                                      </td>
                                      <td className="text-center common-clm action-clm search-bucket  span-2">
                                        {ComonIcons.search_lt}
                                      </td>
                                      <td className="text-center common-clm  action-clm cart-bucket  span-1">
                                        {ComonIcons.True}
                                      </td>
                                      <td className="text-center common-clm  action-clm setting-clm span-1"></td>
                                      <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                                        <div
                                          className="apex-wrapper"
                                          style={{ width: "110px" }}
                                        >
                                          <ReactApexChart
                                            options={this.state.options}
                                            series={this.state.series}
                                            type="radialBar"
                                          />
                                        </div>
                                      </td>
                                    </tr>

                                    <tr className={`sub-tr lvl-2`}>
                                      <td className="center-align business-name-column">
                                        <BusinessName_clm
                                          bi_cls="main"
                                          ac_block="d-none"
                                          plus_block=""
                                          user_image_blk="d-none"
                                          soacialIcons={ComonIcons.facebook}
                                          plus_click={this.plustoggle}
                                          data={
                                            value && value.model
                                              ? value.model.name
                                              : ""
                                          }
                                        />
                                      </td>
                                      <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                                        <Value_round_column
                                          valueClass="nrm"
                                          value="$44 ,410"
                                        />
                                      </td>
                                      <td className="common-clm monthly-budget-clm span-1">
                                        <div className="progress-bar-wrapper">
                                          <div className="progress-bar-block d-flex align-items-center">
                                            <Progress value="50" />
                                            <span className="percentage">
                                              50%
                                            </span>
                                            <div className="value-blk">
                                              $25,225
                                            </div>
                                            <div className="increase-value red">
                                              100%
                                            </div>
                                            <div className="decrease-value red">
                                              -32%
                                            </div>
                                          </div>
                                        </div>
                                      </td>
                                      <td className="text-center common-clm daily-spend-clm span-2 value-round-column">
                                        <Value_round_column
                                          customClass="d-none"
                                          valueClass="ib-tx-fifth"
                                          value="$1410"
                                        />
                                      </td>
                                      <td className="text-center common-clm  daily-spend-clm span-1">
                                        <div className="position-relative">
                                          <div className="value-blk">$319</div>
                                          <div className="increase-value red">
                                            100%
                                          </div>
                                          <div className="decrease-value red">
                                            -32%
                                          </div>
                                        </div>
                                      </td>
                                      <td className="text-center common-clm  performance-clm span-1">
                                        Rev/Cost
                                      </td>
                                      <td className="text-center common-clm  performance-clm span-2">
                                        $41,970
                                      </td>
                                      <td className="text-center common-clm performance-clm span-3 value-round-column">
                                        <Value_round_column
                                          // customClass="d-none"
                                          valueClass="ib-tx-fifth w-auto"
                                          value="1.3"
                                        />
                                      </td>
                                      <td className="text-center common-clm performance-clm span-4 current-column">
                                        Current
                                      </td>

                                      <td className="text-center common-clm action-clm checked-clm value-round-column">
                                        {ComonIcons.checked_lt}
                                      </td>
                                      <td className="text-center common-clm action-clm search-bucket  span-2">
                                        {ComonIcons.search_lt}
                                      </td>
                                      <td className="text-center common-clm  action-clm cart-bucket  span-1">
                                        {ComonIcons.True}
                                      </td>
                                      <td className="text-center common-clm  action-clm setting-clm span-1"></td>
                                      <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                                        <div
                                          className="apex-wrapper"
                                          style={{ width: "110px" }}
                                        >
                                          <ReactApexChart
                                            options={this.state.options}
                                            series={this.state.series}
                                            type="radialBar"
                                          />
                                        </div>
                                      </td>
                                    </tr>

                                    <tr className="sub-tr ar-hide">
                                      <td className="center-align business-name-column">
                                        <BusinessName_clm
                                          bi_cls="main"
                                          ac_block="d-none"
                                          plus_block="d-none"
                                          user_image_blk="d-none"
                                          soacialIcons={ComonIcons.graph}
                                        />
                                      </td>
                                      <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                                        <Value_round_column
                                          valueClass="nrm"
                                          value="$44 ,410"
                                        />
                                      </td>
                                      <td className="common-clm monthly-budget-clm span-1">
                                        <div className="progress-bar-wrapper">
                                          <div className="progress-bar-block d-flex align-items-center">
                                            <Progress value="50" />
                                            <span className="percentage">
                                              50%
                                            </span>
                                            <div className="value-blk">
                                              $25,225
                                            </div>
                                            <div className="increase-value red">
                                              100%
                                            </div>
                                            <div className="decrease-value red">
                                              -32%
                                            </div>
                                          </div>
                                        </div>
                                      </td>
                                      <td className="text-center common-clm daily-spend-clm span-2 value-round-column">
                                        <Value_round_column
                                          customClass="d-none"
                                          valueClass="ib-tx-fifth"
                                          value="$1410"
                                        />
                                      </td>
                                      <td className="text-center common-clm  daily-spend-clm span-1">
                                        <div className="position-relative">
                                          <div className="value-blk">$319</div>
                                          <div className="increase-value red">
                                            100%
                                          </div>
                                          <div className="decrease-value red">
                                            -32%
                                          </div>
                                        </div>
                                      </td>
                                      <td className="text-center common-clm  performance-clm span-1">
                                        Rev/Cost
                                      </td>
                                      <td className="text-center common-clm  performance-clm span-2">
                                        $41,970
                                      </td>
                                      <td className="text-center common-clm performance-clm span-3 value-round-column">
                                        <Value_round_column
                                          // customClass="d-none"
                                          valueClass="ib-tx-fifth w-auto"
                                          value="1.3"
                                        />
                                      </td>
                                      <td className="text-center common-clm performance-clm span-4 current-column">
                                        Current
                                      </td>

                                      <td className="text-center common-clm action-clm checked-clm value-round-column">
                                        {ComonIcons.checked_lt}
                                      </td>
                                      <td className="text-center common-clm action-clm search-bucket  span-2">
                                        {ComonIcons.search_lt}
                                      </td>
                                      <td className="text-center common-clm  action-clm cart-bucket  span-1">
                                        {ComonIcons.True}
                                      </td>
                                      <td className="text-center common-clm  action-clm setting-clm span-1"></td>
                                      <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                                        <div
                                          className="apex-wrapper"
                                          style={{ width: "110px" }}
                                        >
                                          <ReactApexChart
                                            options={this.state.options}
                                            series={this.state.series}
                                            type="radialBar"
                                          />
                                        </div>
                                      </td>
                                    </tr>
                                  </>
                                ))}
                            </>
                          ) : null} */

//   Just above Modal inside cardody
/* <div className>
              <div className="app-table comon-budget-table mt-2 horizontal-responsive-table">
                <Table bordered responsive className="businessinfo-tbl">
                  <thead>
                    <tr>
                      <th>Automatic Check</th>
                      <th>Problems</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="">Ad Extensions </td>
                      <td>Problems</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </div> */

//Table Body
/* {dashboardData && dashboardData.results
                    ? dashboardData.results.map((item, idx) => (
                        <>
                          <tr className="main-tr">
                            <td className="center-align business-name-column">
                              <div className="d-flex align-items-center">
                                <span className="d-inline-flex">
                                  <ChevronDown
                                    size={25}
                                    onClick={e => {
                                      const currentExpandedRows = this.state
                                        .expandedRows;
                                      const isRowExpanded = currentExpandedRows.includes(
                                        item.model._id
                                      );
                                      const newExpandedRows = isRowExpanded
                                        ? currentExpandedRows.filter(
                                            id => id !== item.model._id
                                          )
                                        : currentExpandedRows.concat(
                                            item.model._id
                                          );

                                      console.log(newExpandedRows);

                                      this.setState({
                                        expandedRows: newExpandedRows
                                      });
                                    }}
                                  />
                                </span>
                                <span className="d-inline-flex">
                                  {item && item.model_type === "business" ? (
                                    <Link
                                      to={`/businesses/${item.model._id}/details`}
                                    >
                                      <BusinessName_clm
                                        bi_cls="main"
                                        ac_block=""
                                        plus_block="d-none"
                                        toggle={this.toggle}
                                        data={
                                          item && item.model ? item.model : ""
                                        }
                                      />
                                    </Link>
                                  ) : (
                                    <BusinessName_clm
                                      bi_cls="main"
                                      ac_block=""
                                      plus_block="d-none"
                                      toggle={this.toggle}
                                      data={
                                        item && item.model ? item.model : ""
                                      }
                                    />
                                  )}
                                </span>
                              </div>
                              {console.log(this.state.expandedRows)}
                            </td>
                            <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                              <Value_round_column
                                valueClass="nrm"
                                value={
                                  item && item.budget ? item.budget.budget : ""
                                }
                              />
                            </td>
                            <td className="common-clm monthly-budget-clm span-1">
                              <div className="progress-bar-wrapper">
                                <div
                                  className="progress-bar-block d-flex align-items-center"
                                  data-tip={`Total Spend : $ ${Math.ceil(
                                    item.metrics.spend_total -
                                      item.metrics.spend
                                  )}`}
                                >
                                  <Progress
                                    value={
                                      item && item.metrics
                                        ? (
                                            (item.metrics.spend_total /
                                              item.budget.budget) *
                                            100
                                          ).toFixed(1)
                                        : ""
                                    }
                                  />
                                  <span className="percentage">
                                    {item && item.metrics
                                      ? (
                                          (item.metrics.spend_total /
                                            item.budget.budget) *
                                          100
                                        ).toFixed(1)
                                      : 0}
                                  </span>
                                  <div className="value-blk">
                                    $
                                    {item && item.metrics
                                      ? Math.ceil(
                                          item.metrics.spend_total -
                                            item.metrics.spend
                                        )
                                      : ""}
                                  </div>
                                  <div className="increase-value red">100%</div>
                                  <div className="decrease-value red">-32%</div>
                                  <ReactTooltip />
                                </div>
                              </div>
                            </td>
                            <td
                              className="text-center common-clm daily-spend-clm span-2 value-round-column"
                              data-tip={`Yesterday Pace : $ ${Math.ceil(
                                item.metrics.pace
                              )}`}
                            >
                              <Value_round_column
                                customClass="d-none"
                                valueClass="ib-tx-fifth"
                                value={
                                  item && item.metrics
                                    ? Math.ceil(item.metrics.pace)
                                    : ""
                                }
                              />
                              <ReactTooltip />
                            </td>
                            <td
                              className="text-center common-clm  daily-spend-clm span-1"
                              data-tip={`Today Spend : $ ${Math.ceil(
                                item.metrics_yesterday.spend
                              )}`}
                            >
                              <div className="position-relative">
                                <div className="value-blk">
                                  {item && item.metrics_yesterday
                                    ? Math.ceil(item.metrics_yesterday.spend)
                                    : ""}
                                </div>
                                <div className="increase-value red">100%</div>
                                <div className="decrease-value red">-32%</div>
                              </div>
                              <ReactTooltip />
                            </td>
                            <td className="text-center common-clm  performance-clm span-1">
                              {item && item.budget.goal_type
                                ? this.goal_type(item.budget.goal_type)
                                : ""}
                            </td>
                            <td
                              className="text-center common-clm  performance-clm span-2"
                              data-tip={this.goal_type_tooltip(
                                item.budget.goal_type,
                                item.metrics_yesterday.results
                              )}
                            >
                              <span>
                                {item && item.metrics
                                  ? Math.ceil(item.metrics.results)
                                  : ""}
                              </span>
                              <ReactTooltip />
                            </td>
                            <td
                              className="text-center common-clm performance-clm span-3 value-round-column"
                              data-tip={this.goal_type_tooltipForTarget(
                                item.budget.goal_type,
                                item.budget.goal_value
                              )}
                            >
                              <Value_round_column
                                // customClass="d-none"
                                valueClass="ib-tx-fifth w-auto"
                                value={
                                  item && item.budget
                                    ? Math.ceil(item.budget.goal_value)
                                    : ""
                                }
                              />
                              <ReactTooltip />
                            </td>
                            <td
                              className="text-center common-clm performance-clm span-4 current-column"
                              data-tip={this.goal_type_tooltipForCurrentCell(
                                item.budget.goal_type,
                                item.metrics.ratio.toFixed(2)
                              )}
                            >
                              <span>
                                {item && item.metrics
                                  ? item.metrics.ratio.toFixed(2)
                                  : ""}
                              </span>
                              <ReactTooltip />
                            </td>

                            <td
                              className="text-center common-clm action-clm checked-clm value-round-column"
                              onClick={() => {
                                history.push("/tasks");
                              }}
                            >
                              <span style={{ cursor: "pointer" }}>
                                {item ? item.task_count : 0}
                              </span>
                            </td>
                            <td className="text-center common-clm action-clm search-bucket  span-2">
                              <span
                                // onClick={()=>{
                                //   history.push('/tasks')
                                // }}
                                style={{ cursor: "pointer" }}
                              ></span>
                              {item ? Math.ceil(item.metrics.sqr_progress) : 0}
                            </td>
                            <td className="text-center common-clm  action-clm cart-bucket  span-1">
                              <span
                                // onClick={()=>{
                                //   history.push('/tasks')
                                // }}
                                style={{ cursor: "pointer" }}
                              >
                                {item
                                  ? Math.ceil(item.metrics.setup_progress)
                                  : 0}
                              </span>
                            </td>
                            <td className="text-center common-clm  action-clm setting-clm span-1">
                              <span
                                //   onClick={()=>{
                                //   history.push('/merchant')
                                // }}
                                style={{ cursor: "pointer" }}
                              >
                                {item
                                  ? Math.ceil(
                                      item.metrics.ad_extensions_progress
                                    )
                                  : 0}
                              </span>
                            </td>
                            <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                              <div
                                className="apex-wrapper"
                                style={{ width: "110px" }}
                              >
                                <div
                                  className
                                  id="controlledPopover"
                                  onClick={() => {
                                    console.log(item.model_type);
                                    this.setPopoverOpen();
                                  }}
                                  // onMouseEnter={() => {this.setPopoverOpen()}}
                                  // onMouseLeave={() => {this.setPopoverOpen()}}
                                  Controlled
                                >
                                  <ReactApexChart
                                    options={this.state.options}
                                    series={
                                      item && item.metrics
                                        ? [item.metrics.score]
                                        : 0
                                    }
                                    // series={this.state.series}
                                    type="radialBar"
                                  />
                                </div>
                                <Popover
                                  placement="left"
                                  target="controlledPopover"
                                  isOpen={this.state.popoverOpen}
                                  toggle={() => this.setPopoverOpen}
                                  className="popover-block"
                                >
                                  <PopoverBody>
                                    <div className="main-header">
                                      <ul className="header-list-block">
                                        <li className="header-tab-element">
                                          <Link className="tab-link">
                                            Yesterday
                                          </Link>
                                        </li>
                                        <li className="header-tab-element">
                                          <Link className="tab-link">
                                            Today
                                          </Link>
                                        </li>
                                      </ul>
                                    </div>
                                    <div className>
                                      <Table
                                        bordered
                                        responsive
                                        className="mb-0"
                                      >
                                        <thead className="table-head-title">
                                          <tr>
                                            <th
                                              rowspan="2"
                                              className="side-title-column"
                                            ></th>
                                            <th
                                              rowspan="2"
                                              className="weight-clm"
                                            >
                                              Weight
                                            </th>
                                            <th
                                              rowspan="2"
                                              className="target-clm"
                                            >
                                              Target
                                            </th>
                                            <th
                                              rowspan="2"
                                              className="current-clm"
                                            >
                                              Current
                                            </th>
                                            <th
                                              rowspan="2"
                                              className="diff-clm"
                                            >
                                              Diff
                                            </th>
                                            <th
                                              colSpan="2"
                                              className="tollerence-main-clm"
                                            >
                                              Tolerance
                                            </th>
                                            <th
                                              rowspan="2"
                                              className="current-score-clm"
                                            >
                                              Current <br />
                                              Score Level
                                            </th>
                                            <th
                                              rowspan="2"
                                              className="score-clm"
                                            >
                                              Score
                                            </th>
                                          </tr>
                                          <tr>
                                            <th className="tollerence-first-clm">
                                              Good
                                            </th>
                                            <th className="tollerence-second-clm">
                                              Mid
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          <tr>
                                            <td className="side-title-column">
                                              Total Spend
                                            </td>
                                            <td className="weight-clm">
                                              
                                              35%
                                            </td>
                                            <td className="target-clm"></td>
                                            <td className="current-clm"></td>
                                            <td className="diff-clm"></td>
                                            <td className="tollerence-first-clm">
                                              3 2 2 32
                                            </td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">0.16%</td>
                                          </tr>
                                          <tr>
                                            <td className="side-title-column">
                                              Spend Yesterday
                                            </td>
                                            <td className="weight-clm">7%</td>
                                            <td className="target-clm"></td>
                                            <td className="current-clm"></td>
                                            <td className="diff-clm minus">
                                              -6.5%
                                            </td>
                                            <td className="tollerence-first-clm"></td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">0.0%</td>
                                          </tr>
                                          <tr>
                                            <td className="side-title-column">
                                              Cpa
                                            </td>
                                            <td className="weight-clm">30%</td>
                                            <td className="target-clm"></td>
                                            <td className="current-clm"></td>
                                            <td className="diff-clm"></td>
                                            <td className="tollerence-first-clm"></td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">24.0%</td>
                                          </tr>
                                          <tr>
                                            <td className="side-title-column">
                                              Setup
                                            </td>
                                            <td className="weight-clm">20</td>
                                            <td className="target-clm">100%</td>
                                            <td className="current-clm">99%</td>
                                            <td className="diff-clm"></td>
                                            <td className="tollerence-first-clm"></td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">19.8%</td>
                                          </tr>
                                          <tr>
                                            <td className="side-title-column">
                                              Tasks
                                            </td>
                                            <td className="weight-clm">8</td>
                                            <td className="target-clm">0</td>
                                            <td className="current-clm">0</td>
                                            <td className="diff-clm"></td>
                                            <td className="tollerence-first-clm"></td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">8.0%</td>
                                          </tr>
                                          <tr>
                                            <td className="side-title-column">
                                              Sqr
                                            </td>
                                            <td className="weight-clm">15</td>
                                            <td className="target-clm">100%</td>
                                            <td className="current-clm">75%</td>
                                            <td className="diff-clm"></td>
                                            <td className="tollerence-first-clm"></td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">12.8%</td>
                                          </tr>
                                          <tr>
                                            <td className="side-title-column">
                                              Ad Extentions
                                            </td>
                                            <td className="weight-clm">5</td>
                                            <td className="target-clm">100%</td>
                                            <td className="current-clm">82%</td>
                                            <td className="diff-clm"></td>
                                            <td className="tollerence-first-clm"></td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">4.3%</td>
                                          </tr>
                                          <tr>
                                            <td className="side-title-column">
                                              Ad Extentions
                                            </td>
                                            <td className="weight-clm">5</td>
                                            <td className="target-clm"></td>
                                            <td className="current-clm"></td>
                                            <td className="diff-clm"></td>
                                            <td className="tollerence-first-clm"></td>
                                            <td className="tollerence-second-clm"></td>
                                            <td className="current-score-clm"></td>
                                            <td className="score-clm">84.8%</td>
                                          </tr>
                                        </tbody>
                                      </Table>
                                    </div>
                                  </PopoverBody>
                                </Popover>
                              </div>
                            </td>
                          </tr>
                        </>
                      ))
                    : ""} */
