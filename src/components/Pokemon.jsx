import React, { useState, useEffect } from 'react'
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
    Toolbar,
    IconButton,
    LinearProgress,
    Divider,
    Button
} from '@material-ui/core'
import { ArrowBack } from '@material-ui/icons'
import { useHistory, useParams } from 'react-router-dom'
import mockData from '../data/mockData'

function Pokemon() {
    const history = useHistory()
    const { pokemonID } = useParams()
    const [pokemon, setPokemon] = useState(null)
    const [showShiny, setShowShiny] = useState(false)

    useEffect(() => {
        // Get Pokemon data from mock data
        const pokemonData = mockData[pokemonID]
        if (pokemonData) {
            setPokemon(pokemonData)
        } else {
            // If Pokemon not found, redirect to home
            history.push('/')
        }
    }, [pokemonID, history])

    const handleBackClick = () => {
        history.push('/')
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

    const getStatColor = (statValue) => {
        if (statValue >= 100) return '#4CAF50' // Green for high stats
        if (statValue >= 70) return '#FF9800'  // Orange for medium stats
        return '#F44336' // Red for low stats
    }

    if (!pokemon) {
        return (
            <Container>
                <Typography variant="h4" style={{ textAlign: 'center', marginTop: '2rem' }}>
                    Pokemon not found!
                </Typography>
            </Container>
        )
    }

    return (
        <div>
            <AppBar position="static" style={{ backgroundColor: '#3f51b5' }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" onClick={handleBackClick}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h6" component="h1" style={{ flexGrow: 1 }}>
                        Pokémon Details
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" style={{ paddingTop: '2rem' }}>
                <Grid container spacing={4}>
                    {/* Left Column - Pokemon Image and Basic Info */}
                    <Grid item xs={12} md={6}>
                        <Card>
                            <CardContent style={{ textAlign: 'center' }}>
                                <Typography variant="h3" component="h2" gutterBottom style={{ textTransform: 'capitalize', color: '#333' }}>
                                    {pokemon.name}
                                </Typography>
                                
                                <Typography variant="h6" color="textSecondary" gutterBottom>
                                    #{pokemon.id.toString().padStart(3, '0')}
                                </Typography>

                                <CardMedia
                                    component="img"
                                    height="300"
                                    image={showShiny ? pokemon.sprites.front_shiny : pokemon.sprites.front_default}
                                    alt={pokemon.name}
                                    style={{ 
                                        objectFit: 'contain', 
                                        backgroundColor: '#f5f5f5', 
                                        borderRadius: '8px',
                                        marginBottom: '1rem'
                                    }}
                                />

                                <Box display="flex" justifyContent="center" gap={2} mb={2}>
                                    <Button 
                                        variant={!showShiny ? "contained" : "outlined"} 
                                        onClick={() => setShowShiny(false)}
                                        style={{ backgroundColor: !showShiny ? '#3f51b5' : 'transparent' }}
                                    >
                                        Normal
                                    </Button>
                                    <Button 
                                        variant={showShiny ? "contained" : "outlined"} 
                                        onClick={() => setShowShiny(true)}
                                        style={{ backgroundColor: showShiny ? '#FF9800' : 'transparent' }}
                                    >
                                        ✨ Shiny
                                    </Button>
                                </Box>

                                <Box display="flex" justifyContent="center" flexWrap="wrap" gap={1} mb={2}>
                                    {pokemon.types.map((type, index) => (
                                        <Chip
                                            key={index}
                                            label={type.type.name}
                                            style={{
                                                backgroundColor: getTypeColor(type.type.name),
                                                color: 'white',
                                                fontWeight: 'bold',
                                                textTransform: 'capitalize',
                                                fontSize: '1rem',
                                                padding: '0.5rem'
                                            }}
                                        />
                                    ))}
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Right Column - Pokemon Stats and Details */}
                    <Grid item xs={12} md={6}>
                        <Card>
                            <CardContent>
                                <Typography variant="h5" component="h3" gutterBottom style={{ color: '#3f51b5' }}>
                                    Physical Characteristics
                                </Typography>
                                
                                <Grid container spacing={2} style={{ marginBottom: '1.5rem' }}>
                                    <Grid item xs={6}>
                                        <Box textAlign="center" p={2} style={{ backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
                                            <Typography variant="h4" style={{ color: '#3f51b5' }}>
                                                {(pokemon.height / 10).toFixed(1)}m
                                            </Typography>
                                            <Typography variant="body1" color="textSecondary">
                                                Height
                                            </Typography>
                                        </Box>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Box textAlign="center" p={2} style={{ backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
                                            <Typography variant="h4" style={{ color: '#3f51b5' }}>
                                                {(pokemon.weight / 10).toFixed(1)}kg
                                            </Typography>
                                            <Typography variant="body1" color="textSecondary">
                                                Weight
                                            </Typography>
                                        </Box>
                                    </Grid>
                                </Grid>

                                <Divider style={{ margin: '1rem 0' }} />

                                <Typography variant="h5" component="h3" gutterBottom style={{ color: '#3f51b5' }}>
                                    Base Stats
                                </Typography>

                                {/* Mock Stats - since our data doesn't have stats, I'll create some based on the Pokemon */}
                                {[
                                    { name: 'HP', value: pokemon.id === 1 ? 45 : pokemon.id === 2 ? 60 : pokemon.id === 4 ? 39 : 44 },
                                    { name: 'Attack', value: pokemon.id === 1 ? 49 : pokemon.id === 2 ? 62 : pokemon.id === 4 ? 52 : 48 },
                                    { name: 'Defense', value: pokemon.id === 1 ? 49 : pokemon.id === 2 ? 63 : pokemon.id === 4 ? 43 : 65 },
                                    { name: 'Sp. Attack', value: pokemon.id === 1 ? 65 : pokemon.id === 2 ? 80 : pokemon.id === 4 ? 60 : 50 },
                                    { name: 'Sp. Defense', value: pokemon.id === 1 ? 65 : pokemon.id === 2 ? 80 : pokemon.id === 4 ? 50 : 64 },
                                    { name: 'Speed', value: pokemon.id === 1 ? 45 : pokemon.id === 2 ? 60 : pokemon.id === 4 ? 65 : 43 }
                                ].map((stat, index) => (
                                    <Box key={index} mb={2}>
                                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
                                            <Typography variant="body1" style={{ fontWeight: 'bold' }}>
                                                {stat.name}
                                            </Typography>
                                            <Typography variant="body1" style={{ fontWeight: 'bold', color: getStatColor(stat.value) }}>
                                                {stat.value}
                                            </Typography>
                                        </Box>
                                        <LinearProgress 
                                            variant="determinate" 
                                            value={(stat.value / 150) * 100} 
                                            style={{ 
                                                height: '8px', 
                                                borderRadius: '4px',
                                                backgroundColor: '#e0e0e0'
                                            }}
                                            classes={{
                                                bar: {
                                                    backgroundColor: getStatColor(stat.value)
                                                }
                                            }}
                                        />
                                    </Box>
                                ))}

                                <Box textAlign="center" mt={3}>
                                    <Typography variant="body2" color="textSecondary">
                                        Species: {pokemon.species.name}
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Container>
        </div>
    )
}

export default Pokemon
