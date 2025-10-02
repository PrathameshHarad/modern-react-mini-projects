import Rating from "./components/Rating";

const App = () => {
  return (
    <div>
      <Rating
        heading="How do you feel about React?"
        feedbackMessages={[
          "Hate it",
          "Dislike it",
          "Meh",
          "Like it",
          "Love it",
        ]}
        color="Gold"
      />
    </div>
  );
};

export default App;
