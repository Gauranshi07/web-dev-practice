import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

const InfoBox = ({info}) => {
    let image_URL="https://images.unsplash.com/photo-1565010431002-0c91cad04dd3?q=80&w=2028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  return (
    <div className="InfoBox">
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={image_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <p>Temperature - {info.temperature}&deg;C</p>
          <p><span>Min Temp - {info.tempMin}&deg;C</span> <span> Max Temp - {info.tempMax}&deg;C</span></p>
          <p>Humidity - {info.humidity}</p>
          <p>Pressure - {info.pressure}</p>
          <p>The weather can be described as <i>{info.description}</i> and can feels like <i>{info.feelsLike}&deg;C</i></p>
        </Typography>
      </CardContent>
    </Card>
    </div>
  )
}

export default InfoBox