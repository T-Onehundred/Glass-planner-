class Spring{constructor(x,k=220,c=24){this.x=this.to=x;this.v=0;this.k=k;this.c=c}
  step(dt){const n=Math.ceil(dt/.004)||1,h=dt/n;for(let i=0;i<n;i++){this.v+=((this.to-this.x)*this.k-this.c*this.v)*h;this.x+=this.v*h}return this.x}
  busy(e=.002){return Math.abs(this.v)>e*8||Math.abs(this.to-this.x)>e}
  land(){this.x=this.to;this.v=0}}
