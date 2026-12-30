import { Link } from "react-router-dom";

const MentorList = ({ initialPosts, profileUrls }) => {
  return (
    <>
      {initialPosts.map((mentor, index) => (
        <li key={mentor.id} className="doner flex flex-col-reverse">
          <div className="flex">
            <Link to={`/userprofile/${mentor.id}`}>
              <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden flex flex-col justify-center items-center">
                <div>
                  <img
                    className="object-center object-cover h-auto w-full"
                    src={profileUrls[index]}
                    alt="photo"
                  />
                </div>
                <div className="text-center py-8 sm:py-6">
                  <p className="text-base text-gray-400 font-normal">
                    {mentor.name}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </li>
      ))}
    </>
  );
};

export default MentorList;
