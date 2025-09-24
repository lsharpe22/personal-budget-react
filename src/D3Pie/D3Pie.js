import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import axios from 'axios';

const D3Pie = () => {
  const d3Ref = useRef();

  useEffect(() => {
    const width = 450, height = 450, radius = Math.min(width, height) / 2;

    const svg = d3.select(d3Ref.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${width / 2}, ${height / 2})`);

    axios.get('http://localhost:3000/budget')
      .then(res => {
        const data = res.data.myBudget.map(d => ({ label: d.title, value: d.budget }));
        const color = d3.scaleOrdinal(d3.schemeCategory10);

        const pie = d3.pie().value(d => d.value);
        const data_ready = pie(data);

        const arc = d3.arc().innerRadius(radius * 0.4).outerRadius(radius * 0.8);

        svg.selectAll('path')
          .data(data_ready)
          .enter()
          .append('path')
          .attr('d', arc)
          .attr('fill', d => color(d.data.label))
          .attr('stroke', 'white')
          .style('stroke-width', '2px');
      })
      .catch(err => console.error(err));
  }, []);

  return <div ref={d3Ref}></div>;
};

export default D3Pie;
