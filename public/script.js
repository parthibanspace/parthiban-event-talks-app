document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    let talks = [];

    const fetchTalks = async () => {
        try {
            const response = await fetch('/api/talks');
            talks = await response.json();
            renderSchedule(talks);
        } catch (error) {
            console.error('Error fetching talks:', error);
        }
    };

    const renderSchedule = (talksToRender) => {
        scheduleContainer.innerHTML = '';
        let startTime = new Date('2024-01-01T10:00:00');

        talksToRender.forEach((talk, index) => {
            const talkElement = document.createElement('div');
            talkElement.classList.add('talk');

            const endTime = new Date(startTime.getTime() + talk.duration * 60000);

            talkElement.innerHTML = `
                <div class="talk-header">
                    <div class="talk-title">${talk.title}</div>
                    <div class="talk-time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                </div>
                <div class="talk-speakers">By: ${talk.speakers.join(', ')}</div>
                <div class="talk-description">${talk.description}</div>
                <div class="talk-category">Category: ${talk.category.join(', ')}</div>
            `;
            scheduleContainer.appendChild(talkElement);

            startTime = new Date(endTime.getTime() + 10 * 60000);

            if (index === 2) {
                const lunchBreakElement = document.createElement('div');
                lunchBreakElement.classList.add('talk');
                const lunchEndTime = new Date(startTime.getTime() + 60 * 60000);
                lunchBreakElement.innerHTML = `
                <div class="talk-header">
                    <div class="talk-title">Lunch Break</div>
                    <div class="talk-time">${formatTime(startTime)} - ${formatTime(lunchEndTime)}</div>
                </div>
                `;
                scheduleContainer.appendChild(lunchBreakElement);
                startTime = lunchEndTime;
            }
        });
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const filterTalks = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTalks = talks.filter(talk => {
            return talk.category.some(category => category.toLowerCase().includes(searchTerm));
        });
        renderSchedule(filteredTalks);
    };

    searchInput.addEventListener('input', filterTalks);

    fetchTalks();
});
