import React from 'react'
import { 
    Container, 
    Grid, 
    Card, 
    CardContent, 
    CardMedia, 
    Typography, 
    Chip, 
    Box,
    AppBar,
    Toolbar
} from '@material-ui/core'
import { useHistory } from 'react-router-dom'
import mockData from '../data/mockData'

function Pokehome() {
    const history = useHistory()

    const handlePokemonClick = (pokemonId) => {
        history.push(`/${pokemonId}`)
    }

    const getTypeColor = (type) => {
        const colors = {
            grass: '#4CAF50',
            poison: '#9C27B0',
            fire: '#FF5722',
            water: '#2196F3',
            electric: '#FFEB3B',
            ice: '#00BCD4',
            fighting: '#795548',
            psychic: '#E91E63',
            dark: '#424242',
            rock: '#8D6E63',
            bug: '#689F38',
            ghost: '#7C4DFF',
            steel: '#607D8B',
            flying: '#03A9F4',
            normal: '#9E9E9E',
            ground: '#8BC34A'
        }
        return colors[type] || '#757575'
    }

    return (
        <div>
            <AppBar position="static" style={{ backgroundColor: '#3f51b5', marginBottom: '2rem' }}>
                <Toolbar>
                    <Typography variant="h4" component="h1" style={{ flexGrow: 1, textAlign: 'center' }}>
                        🌟 Pokémon Explorer 🌟
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg">
                <Typography variant="h5" component="h2" gutterBottom style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    Choose your Pokémon!
                </Typography>

                <Grid container spacing={3}>
                    {Object.values(mockData).map((pokemon) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={pokemon.id}>
                            <Card 
                                style={{ 
                                    cursor: 'pointer', 
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    '&:hover': {
                                        transform: 'scale(1.05)',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                                    }
                                }}
                                onClick={() => handlePokemonClick(pokemon.id)}
                                onMouseEnter={(e) => {
                                    e.target.closest('.MuiCard-root').style.transform = 'scale(1.05)'
                                    e.target.closest('.MuiCard-root').style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)'
                                }}
                                onMouseLeave={(e) => {
                                    e.target.closest('.MuiCard-root').style.transform = 'scale(1)'
                                    e.target.closest('.MuiCard-root').style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)'
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={pokemon.sprites.front_default}
                                    alt={pokemon.name}
                                    style={{ objectFit: 'contain', backgroundColor: '#f5f5f5' }}
                                />
                                <CardContent>
                                    <Typography variant="h6" component="h3" gutterBottom style={{ textTransform: 'capitalize', textAlign: 'center' }}>
                                        {pokemon.name}
                                    </Typography>
                                    
                                    <Typography variant="body2" color="textSecondary" gutterBottom style={{ textAlign: 'center' }}>
                                        #{pokemon.id.toString().padStart(3, '0')}
                                    </Typography>

                                    <Box display="flex" justifyContent="center" flexWrap="wrap" gap={1} mt={1}>
                                        {pokemon.types.map((type, index) => (
                                            <Chip
                                                key={index}
                                                label={type.type.name}
                                                style={{
                                                    backgroundColor: getTypeColor(type.type.name),
                                                    color: 'white',
                                                    fontWeight: 'bold',
                                                    textTransform: 'capitalize'
                                                }}
                                                size="small"
                                            />
                                        ))}
                                    </Box>

                                    <Box mt={2} style={{ textAlign: 'center' }}>
                                        <Typography variant="body2" color="textSecondary">
                                            Height: {(pokemon.height / 10).toFixed(1)}m | Weight: {(pokemon.weight / 10).toFixed(1)}kg
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </div>
    )
}

export default Pokehome
