import "./Pagination.css";

function Pagination() {
  return (
    <div className="pagination">
      <span className="nav disabled">‹ Back</span>

      <div className="pages">
        <span className="active">1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        <span>5</span>
        <span>6</span>
        <span>7</span>
        <span>8</span>
        <span>9</span>
        <span>10</span>
        <span>11</span>
        <span>12</span>
        <span>13</span>
        <span>14</span>
        <span>15</span>
        <span className="dots">...</span>
        <span>25</span>
      </div>

      <span className="nav">Next ›</span>

      <div className="per-page">
        Result per page <span className="value">50 ▾</span>
      </div>
    </div>
  );
}

export default Pagination;
