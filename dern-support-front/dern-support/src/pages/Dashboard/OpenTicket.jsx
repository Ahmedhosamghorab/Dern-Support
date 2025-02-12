import { useRef, useState } from "react";

export default function OpenTicket() {
  const title = useRef(null);
  const ticketType = useRef(null);
  const status = useRef(null);
  const referenceNumber = useRef(null);
  const description = useRef(null);

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState(null);

  const validateForm = () => {
    let isValid = true;
    let newErrors = {};

    if (!title.current.value) {
      isValid = false;
      newErrors.title = "Title is required";
    }

    if (!ticketType.current.value) {
      isValid = false;
      newErrors.ticketType = "Ticket Type is required";
    }

    if (!status.current.value) {
      isValid = false;
      newErrors.status = "Status is required";
    }

    if (!referenceNumber.current.value) {
      isValid = false;
      newErrors.referenceNumber = "Reference number is required";
    }

    if (!description.current.value) {
      isValid = false;
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);
    return isValid;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSuccessMsg("Ticket submitted successfully!");
      setTimeout(() => setSuccessMsg(null), 3000);
    }
  };

  return (
    <div className="w-[85vw] max-md:w-full flex flex-col justify-center items-center bg-black min-h-screen  relative max-md:left-0 left-[15%]">
      <div className="w-full max-w-lg p-5">
        <h1 className="text-white text-center font-bold text-3xl mb-5">
          Open New Ticket
        </h1>

        {/* Success Message */}
        {successMsg && (
          <div className="absolute top-1/2 h-[50%] flex flex-col justify-center items-center left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-4 bg-gray-800 text-white text-center rounded-lg w-[90%] sm:w-[400px]">
            <p>{successMsg}</p>
          </div>
        )}

        <form className="w-full" onSubmit={submit}>
          {/* Ticket Title */}
          <div className="mb-4">
            <label className="block text-gray-300 text-sm font-bold mb-1">
              Ticket Title
            </label>
            <input
              ref={title}
              className="appearance-none block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 mb-1 focus:outline-none focus:bg-gray-700"
              type="text"
              placeholder="Enter ticket title"
            />
            {errors.title && (
              <span className="text-red-500 text-xs">{errors.title}</span>
            )}
          </div>

          {/* Ticket Type */}
          <div className="mb-4">
            <label className="block text-gray-300 text-sm font-bold mb-1">
              Ticket Type
            </label>
            <select
              ref={ticketType}
              className="block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 focus:outline-none focus:bg-gray-700"
            >
              <option value="">Select Type</option>
              <option value="individual">Individual</option>
              <option value="businesses">Businesses</option>
            </select>
            {errors.ticketType && (
              <span className="text-red-500 text-xs">{errors.ticketType}</span>
            )}
          </div>

          {/* Ticket Status */}
          <div className="mb-4">
            <label className="block text-gray-300 text-sm font-bold mb-1">
              Ticket Status
            </label>
            <select
              ref={status}
              className="block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 focus:outline-none focus:bg-gray-700"
            >
              <option value="">Select Status</option>
              <option value="opened">Opened</option>
              <option value="in progress">In Progress</option>
              <option value="canceled">Canceled</option>
              <option value="done">Done</option>
            </select>
            {errors.status && (
              <span className="text-red-500 text-xs">{errors.status}</span>
            )}
          </div>

          {/* Reference Number */}
          <div className="mb-4">
            <label className="block text-gray-300 text-sm font-bold mb-1">
              Reference Number
            </label>
            <input
              ref={referenceNumber}
              className="appearance-none block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 mb-1 focus:outline-none focus:bg-gray-700"
              type="number"
              placeholder="Enter reference number"
            />
            {errors.referenceNumber && (
              <span className="text-red-500 text-xs">{errors.referenceNumber}</span>
            )}
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block text-gray-300 text-sm font-bold mb-1">
              Description
            </label>
            <textarea
              ref={description}
              className="appearance-none block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 mb-1 focus:outline-none focus:bg-gray-700"
              rows="4"
              placeholder="Describe the issue..."
            ></textarea>
            {errors.description && (
              <span className="text-red-500 text-xs">{errors.description}</span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-violet-800 w-full cursor-pointer my-5 text-white font-bold py-2 px-4 rounded hover:bg-violet-700 transition"
          >
            Submit Ticket
          </button>
        </form>
      </div>
    </div>
  );
}
