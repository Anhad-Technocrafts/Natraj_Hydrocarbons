import { Icon } from "@iconify/react/dist/iconify.js";

export default function ServiceDetailsSection({ data }) {
  return (
    <section>
      <div className="container serviceDetailsContainer">
        <div className="cs_height_64 cs_height_lg_50" />
        <div className="row cs_gap_x_40 cs_gap_y_30">
          <div className="col-xl-7">
            <div
              className="cs_fs_20"
              dangerouslySetInnerHTML={{ __html: data.description }}
            ></div>
            
            <div className="aboutBrochureBtnContainer mt-4 mb-4">
              <a
                href={data.brochureButtonUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="fade-left"
                className="cus_brochure_btn cs_btn displayBlock cs_style_1 cs_bold cs_heading_color wow fadeInLeft aos-init aos-animate mt-3"
                
              >
                {data.brochureButtonText}
              </a>
            </div>  
            <hr />
          </div>
          <div className="col-xl-5">
            <div className="row cs_gap_x_20 cs_gap_y_20">
              {data.iconBoxes.map((box, index) => (
                <div className="col-sm-6" key={index}>
                  <div className="cs_iconbox cs_style_2" style={{height: '100%'}}>
                    <div className="cs_iconbox_icon">
                      <i className="d-inline-flex">
                        <Icon icon={box.iconClass} maxWidth="30" height="26" />
                      </i>
                    </div>
                    <p
                      className="cs_iconbox_title cs_bold cs_fs_20 mb-0 cs_heading_color"
                      dangerouslySetInnerHTML={{ __html: box.title }}
                    ></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
