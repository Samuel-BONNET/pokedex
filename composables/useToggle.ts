export const useToggle = () => {
    const seeAllGames = useState('toggle:seeAllGames', () => false)

    const toggleGame = () => {
        seeAllGames.value = !seeAllGames.value
    }

    return { seeAllGames, toggleGame }
}