import React,
{
  useRef,
  useState
}
from "react";


export default function Profile1() {
     const imageRef =
    useRef();

  const [imageURL,
    setImageURL] =
    useState("");

  const [newProfile,
    setNewProfile] =
    useState(true);

  const handleImage =
    (e) => {

      const file =
        e.target.files[0];

      if (file) {

        const preview =
          URL.createObjectURL(file);

        setImageURL(preview);

        setNewProfile(false);

      }

    };
  return (
    
    <div className="profile-container">

      <div className="profile-card">

        <h1>
           Upload Remarks
        </h1>

        <input
          type="file"
          accept="image/*"
          hidden
          ref={imageRef}
          onChange={handleImage}
        />

        {
          newProfile

            ?

            (
              <div
                className="upload-box"

                onClick={() =>
                  imageRef.current.click()
                }
              >

                Click To Upload
                Remarks Picture

              </div>
            )

            :

            (
              <img

                src={imageURL}

                alt="profile"

                className="profile-image"

                onClick={() =>
                  imageRef.current.click()
                }

              />
            )
        }

      </div>

    </div>
  )
}
